import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { person } from '../data/site'
import { useInView } from '../hooks/useInView'
import { hasWebGL, useTheme } from '../hooks/env'
const HeroScene = lazy(() => import('./3d/HeroScene'))

const ease = [.2, .8, .2, 1] as const
export default function Hero({ ready }: { ready: boolean }) {
  const [ref, inView] = useInView<HTMLElement>('0px'), { theme } = useTheme()
  const words = person.display.split(' ')
  return (
    <section id="home" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden" aria-label="Introduction">
      <div className="fallback" />
      {hasWebGL() && <Suspense fallback={null}><HeroScene theme={theme} active={inView} /></Suspense>}
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 45%,var(--bg) 100%),linear-gradient(90deg,color-mix(in srgb,var(--bg) 70%,transparent) 0%,transparent 55%)' }} />
      <div className="wrap relative z-10 flex h-full flex-col justify-end pb-[11svh]">
        <motion.p className="label mb-5" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: .2, duration: .8 }}>Portfolio · {new Date().getFullYear()} · Age {person.age}</motion.p>
        <h1 className="m-0" aria-label={person.display} style={{ font: '700 clamp(3.2rem,11.5vw,11rem)/.84 var(--h)', letterSpacing: '-.06em' }}>
          {words.map((w, wi) => (
            <span key={wi} className="block overflow-hidden pb-[.06em]" aria-hidden>
              <motion.span className={`inline-block ${wi === 1 ? 'chrome' : ''}`} style={{ color: wi === 0 ? 'var(--hi)' : undefined }}
                initial={{ y: '110%', rotate: 4 }} animate={ready ? { y: 0, rotate: 0 } : {}} transition={{ duration: 1.1, delay: .25 + wi * .12, ease }}>{w}</motion.span>
            </span>))}
        </h1>
        <motion.div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 label" style={{ color: 'var(--tx)' }} initial={{ opacity: 0, y: 14 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: .7, duration: .8 }}>
          {person.tagline.map((t, i) => <span key={t} className="flex items-center gap-4">{i > 0 && <i className="h-1 w-1 rounded-full" style={{ background: 'var(--accent)' }} />}{t}</span>)}
        </motion.div>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: .85, duration: .9 }}>
            <p className="m-0 max-w-[22ch]" style={{ font: '500 clamp(1.4rem,2.6vw,2.2rem)/1.15 var(--h)', letterSpacing: '-.02em', color: 'var(--hi)' }}>{person.statement}</p>
            <p className="lead mt-3 mb-0">{person.support}</p>
          </motion.div>
          <motion.div className="flex flex-wrap gap-3" initial={{ opacity: 0, y: 18 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1, duration: .9 }}>
            <a href="projects.html" className="btn btn-solid">Explore my work <ArrowUpRight size={16} /></a>
            <a href="#contact" className="btn btn-ghost">Let's connect</a>
          </motion.div>
        </div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex">
        <span className="label" style={{ fontSize: '.6rem' }}>Scroll</span>
        <span className="relative h-10 w-px overflow-hidden" style={{ background: 'var(--line2)' }}>
          <motion.span className="absolute left-0 top-0 h-4 w-px" style={{ background: 'var(--hi)' }} animate={{ y: [-16, 40] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }} />
        </span>
        <ArrowDown size={12} className="opacity-50" />
      </a>
    </section>
  )
}
