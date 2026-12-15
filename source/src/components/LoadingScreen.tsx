import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { person } from '../data/site'
import { reducedMotion } from '../hooks/env'

// Cinematic opening: counter + monogram, then a split wipe reveals the site.
export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0), [show, setShow] = useState(true)
  useEffect(() => {
    const fast = reducedMotion(), dur = fast ? 200 : 1900, t0 = performance.now(); let raf = 0
    const fonts = (document as any).fonts?.ready ?? Promise.resolve()
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / dur); setN(Math.round(100 * (1 - (1 - k) ** 3)))
      if (k < 1) raf = requestAnimationFrame(tick); else fonts.then(() => setTimeout(() => { setShow(false); onDone() }, fast ? 0 : 250)) }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [onDone])
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-center" aria-live="polite" aria-label={`Loading ${n}%`}
          exit={{ clipPath: 'inset(50% 0 50% 0)' }} initial={{ clipPath: 'inset(0% 0 0% 0)' }} transition={{ duration: .9, ease: [.76, 0, .24, 1] }}
          style={{ background: '#050505' }}>
          <div className="text-center">
            <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}
              className="chrome" style={{ font: '700 clamp(4rem,14vw,9rem)/1 var(--h)', letterSpacing: '-.06em' }}>{person.initials}</motion.div>
            <div className="mt-6 mx-auto h-px w-56 overflow-hidden" style={{ background: 'rgba(229,229,229,.15)' }}>
              <div className="h-full" style={{ width: `${n}%`, background: 'linear-gradient(90deg,#8d9096,#fff,#5B8CFF)' }} />
            </div>
            <div className="mt-4 flex justify-between w-56 mx-auto label" style={{ color: '#9a9ca3' }}><span>Loading world</span><span>{String(n).padStart(3, '0')}</span></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
