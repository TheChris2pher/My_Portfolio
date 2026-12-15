import { useEffect, useRef } from 'react'
import { isTouch, reducedMotion } from '../hooks/env'

// Desktop-only cursor: a dot plus a ring that trails and grows over links. Disabled on touch devices and for reduced motion.
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (isTouch() || reducedMotion()) return
    document.documentElement.classList.add('has-cursor')
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, big = 0, tb = 0, raf = 0, hidden = true
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; if (hidden) { hidden = false; rx = x; ry = y } const t = e.target as Element; tb = t.closest?.('a,button,[data-cursor]') ? 1 : 0 }
    const leave = () => { hidden = true }
    const loop = () => { rx += (x - rx) * .18; ry += (y - ry) * .18; big += (tb - big) * .15
      const o = hidden ? 0 : 1
      if (dot.current) { dot.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${1 - big * .6})`; dot.current.style.opacity = String(o) }
      if (ring.current) { ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${1 + big * 1.4})`; ring.current.style.opacity = String(o * (.55 + big * .3)) }
      raf = requestAnimationFrame(loop) }
    addEventListener('pointermove', move); document.addEventListener('pointerleave', leave); raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); document.documentElement.classList.remove('has-cursor') }
  }, [])
  if (typeof window !== 'undefined' && (isTouch() || reducedMotion())) return null
  return (<>
    <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full opacity-0" style={{ background: 'var(--hi)', mixBlendMode: 'difference' }} />
    <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] h-9 w-9 rounded-full opacity-0" style={{ border: '1px solid var(--hi)', mixBlendMode: 'difference' }} />
  </>)
}
