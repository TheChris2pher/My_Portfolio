import { lazy, Suspense, useState } from 'react'
import { skills } from '../data/site'
import { useInView } from '../hooks/useInView'
import { hasWebGL, useTheme } from '../hooks/env'
import Reveal from './Reveal'
const SkillsScene = lazy(() => import('./3d/SkillsScene'))

export default function Skills() {
  const [active, setActive] = useState<string | null>(null), [ref, inView] = useInView<HTMLDivElement>(), { theme } = useTheme()
  const [seen, setSeen] = useState(false); if (inView && !seen) setSeen(true)   // keep the scene mounted once shown (its HTML labels dislike unmounting)
  return (
    <section id="skills" className="sec" style={{ background: 'var(--bg2)' }} aria-labelledby="skills-h">
      <div className="wrap">
        <Reveal><div className="rule"><span className="label">04 — Toolkit</span></div></Reveal>
        <Reveal><h2 id="skills-h" className="h-sec">Tools behind <span className="chrome">the ideas</span></h2></Reveal>
        <Reveal delay={.1}><p className="lead mt-6">Self-taught and always learning. These are the tools I work with and explore every day — no made-up skill bars, just what I actually use.</p></Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-center">
          <div className="grid gap-8">
            {skills.map(g => (
              <Reveal key={g.group}>
                <p className="label mb-3">{g.group}</p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {g.items.map(s => <li key={s}><button className={`chip ${active === s ? 'on' : ''}`} aria-pressed={active === s}
                    onMouseEnter={() => setActive(s)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(s)} onBlur={() => setActive(null)} onClick={() => setActive(active === s ? null : s)}>{s}</button></li>)}
                </ul>
              </Reveal>))}
          </div>
          <div ref={ref} className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px]" style={{ border: '1px solid var(--line)' }}>
            <div className="fallback" />
            {hasWebGL() && seen && <Suspense fallback={null}><SkillsScene active={active} setActive={setActive} theme={theme} live={inView} /></Suspense>}
            <p className="label pointer-events-none absolute bottom-4 left-5 m-0" style={{ fontSize: '.58rem' }}>Hover a tool to light it up</p>
          </div>
        </div>
      </div>
    </section>
  )
}
