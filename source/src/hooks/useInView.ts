import { useEffect, useRef, useState } from 'react'
// true while the element is on (or near) screen. Used to mount 3D scenes only when visible, which keeps phones fast.
export function useInView<T extends HTMLElement>(margin = '200px') {
  const ref = useRef<T>(null)
  const [inView, set] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin: margin })
    io.observe(el); return () => io.disconnect()
  }, [margin])
  return [ref, inView] as const
}
