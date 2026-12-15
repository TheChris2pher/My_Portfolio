import { lazy, Suspense, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { areas } from '../data/site'
import { useInView } from '../hooks/useInView'
import { hasWebGL, useTheme } from '../hooks/env'
import Reveal from './Reveal'
const CreateScene = lazy(() => import('./3d/CreateScene'))

export default function WhatICreate() {
  const [active, setActive] = useState(0), [ref, inView] = useInView<HTMLDivElement>(), { theme } = useTheme()
  return (
    <section id="create" className="sec" style={{ background: 'var(--bg2)' }} aria-labelledby="create-h">
      <div className="wrap">
        <Reveal><div className="rule"><span className="label">02 — Disciplines</span></div></Reveal>
        <Reveal><h2 id="create-h" className="h-sec">What I <span className="chrome">create</span></h2></Reveal>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <ol className="m-0 list-none p-0" role="list">
            {areas.map((a, i) => { const on = i === active
              return (<li key={a.n} className="border-t" style={{ borderColor: 'var(--line)' }}>
                <button className="group w-full py-6 text-left" aria-expanded={on} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                  <span className="flex items-baseline gap-5">
                    <span className="label w-8 shrink-0" style={{ color: on ? 'var(--accent)' : undefined }}>{a.n}</span>
                    <span className="transition-all duration-500" style={{ font: `700 clamp(1.5rem,3.4vw,2.9rem)/1.05 var(--h)`, letterSpacing: '-.035em', color: on ? 'var(--hi)' : 'var(--tx2)', transform: on ? 'translateX(8px)' : 'none' }}>{a.title}</span>
                  </span>
                  <AnimatePresence initial={false}>{on && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .45, ease: [.2, .8, .2, 1] }}
                      className="lead m-0 overflow-hidden pl-[3.25rem]"><span className="block pt-3">{a.text}</span></motion.p>)}</AnimatePresence>
                </button>
              </li>) })}
          </ol>
          <div ref={ref} className="relative order-first aspect-square w-full overflow-hidden rounded-[28px] lg:sticky lg:top-28 lg:order-none lg:self-start" style={{ border: '1px solid var(--line)' }}>
            <div className="fallback" />
            {hasWebGL() && inView && <Suspense fallback={null}><CreateScene active={active} theme={theme} live={inView} /></Suspense>}
            <div className="pointer-events-none absolute left-5 top-5 label">{areas[active].n} / 05</div>
            <div className="pointer-events-none absolute bottom-5 left-5 right-5 label" style={{ color: 'var(--hi)' }}>{areas[active].title}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
