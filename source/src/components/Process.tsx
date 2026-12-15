import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { process } from '../data/site'
import Reveal from './Reveal'

export default function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <section id="process" className="sec" aria-labelledby="process-h">
      <div className="wrap">
        <Reveal><div className="rule"><span className="label">05 — Process</span></div></Reveal>
        <Reveal><h2 id="process-h" className="h-sec max-w-[14ch]">From imagination <span className="chrome">to reality</span></h2></Reveal>
        <ol ref={ref} className="relative mt-20 list-none p-0">
          <span aria-hidden className="absolute bottom-0 left-[18px] top-0 w-px md:left-1/2" style={{ background: 'var(--line)' }} />
          <motion.span aria-hidden className="absolute left-[18px] top-0 w-px origin-top md:left-1/2" style={{ height: '100%', scaleY: fill, background: 'linear-gradient(var(--hi),var(--accent))' }} />
          {process.map((s, i) => (
            <li key={s.n} className="relative mb-16 grid pl-14 last:mb-0 md:grid-cols-2 md:pl-0">
              <motion.span aria-hidden className="absolute left-[18px] top-3 h-3 w-3 -translate-x-1/2 rounded-full md:left-1/2" style={{ background: 'var(--bg)', border: '2px solid var(--hi)' }}
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ margin: '-30% 0px' }} transition={{ type: 'spring', stiffness: 300 }} />
              <Reveal className={i % 2 ? 'md:col-start-2 md:pl-16' : 'md:pr-16 md:text-right'} y={30}>
                <span style={{ font: '700 clamp(3.5rem,8vw,7rem)/.8 var(--h)', WebkitTextStroke: '1px var(--line2)', color: 'transparent', letterSpacing: '-.05em' }}>{s.n}</span>
                <h3 className="mt-3 mb-2" style={{ font: '700 clamp(1.6rem,3vw,2.4rem)/1 var(--h)', color: 'var(--hi)', letterSpacing: '-.03em' }}>{s.title}</h3>
                <p className="lead m-0 md:ml-auto" style={i % 2 ? { marginLeft: 0 } : undefined}>{s.text}</p>
              </Reveal>
            </li>))}
        </ol>
      </div>
    </section>
  )
}
