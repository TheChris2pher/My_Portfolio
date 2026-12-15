import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { person } from '../data/site'
import Reveal from './Reveal'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']), ring = useTransform(scrollYProgress, [0, 1], [0, 140])
  return (
    <section id="about" className="sec" aria-labelledby="about-h">
      <div className="wrap">
        <Reveal><div className="rule"><span className="label">01 — About</span></div></Reveal>
        <div ref={ref} className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Photo with metallic frame, rotating chrome ring and depth parallax */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px]">
            <motion.div aria-hidden className="absolute -inset-6 rounded-full opacity-60" style={{ rotate: ring, border: '1px dashed var(--line2)' }} />
            <motion.div style={{ y }} className="group relative h-full overflow-hidden rounded-[28px]" data-cursor>
              <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--silver) 35%,var(--bg2)),var(--bg2) 70%)' }} />
              <img src={person.photo} alt={person.photoAlt} width={1100} height={1086} loading="lazy" decoding="async"
                className="absolute inset-x-0 bottom-0 h-[92%] w-full object-cover object-top grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
              <div className="absolute inset-0 rounded-[28px]" style={{ boxShadow: 'inset 0 0 0 1px var(--line2), inset 0 -120px 120px -60px var(--bg)' }} />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <span className="label" style={{ color: 'var(--hi)' }}>{person.name}</span><span className="label">{person.initials} / {person.age}</span>
              </div>
            </motion.div>
          </div>
          <div>
            <Reveal><h2 id="about-h" className="h-sec">Behind the <span className="chrome">creation</span></h2></Reveal>
            <Reveal delay={.1}><p className="mt-8 mb-0" style={{ font: '400 clamp(1.15rem,1.6vw,1.4rem)/1.65 var(--h)', color: 'var(--tx)' }}>{person.about}</p></Reveal>
            <Reveal delay={.2}><blockquote className="my-10 border-l-2 pl-6" style={{ borderColor: 'var(--accent)', font: '500 clamp(1.3rem,2.2vw,1.8rem)/1.3 var(--h)', color: 'var(--hi)' }}>“{person.philosophy}”</blockquote></Reveal>
            <Reveal delay={.25}>
              <div className="grid gap-8 sm:grid-cols-2">
                <div><p className="label mb-3">What I am</p><ul className="m-0 flex list-none flex-wrap gap-2 p-0">{person.roles.map(r => <li key={r} className="chip">{r}</li>)}</ul></div>
                <div><p className="label mb-3">What drives me</p><ul className="m-0 flex list-none flex-wrap gap-2 p-0">{person.interests.map(r => <li key={r} className="chip">{r}</li>)}</ul></div>
              </div>
              <p className="lead mt-8 mb-0">{person.identity}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
