import { ArrowRight } from 'lucide-react'
import { achievements, projects } from '../data/site'
import Reveal from './Reveal'

// Real milestones only. Add them in src/data/site.ts → achievements; until then the highlighted project is shown.
export default function Achievements() {
  const hl = projects.find(p => p.featured)
  return (
    <section id="achievements" className="sec pt-0" aria-labelledby="ach-h">
      <div className="wrap">
        <Reveal><div className="rule"><span className="label">06 — Milestones</span></div></Reveal>
        <Reveal><h2 id="ach-h" className="h-sec mb-12">Achievements</h2></Reveal>
        <ul className="m-0 grid list-none gap-4 p-0">
          {hl && (<Reveal><li className="glass grid items-center gap-4 rounded-[24px] p-7 md:grid-cols-[180px_1fr_auto]">
            <span className="label" style={{ color: 'var(--accent)' }}>Highlight</span>
            <div><p className="m-0" style={{ font: '700 1.6rem/1.1 var(--h)', color: 'var(--hi)' }}>{hl.title}</p><p className="lead mt-2 mb-0">Highlighted development project · {hl.category} · {hl.status}</p></div>
            <a href={`projects.html#${hl.id}`} className="btn btn-ghost">See project <ArrowRight size={16} /></a>
          </li></Reveal>)}
          {achievements.map(a => (<Reveal key={a.title}><li className="grid gap-2 border-t py-7 md:grid-cols-[180px_1fr]" style={{ borderColor: 'var(--line)' }}>
            <span className="label">{a.year}</span><div><p className="m-0" style={{ font: '700 1.4rem/1.2 var(--h)', color: 'var(--hi)' }}>{a.title}</p><p className="lead mt-2 mb-0">{a.text}</p></div>
          </li></Reveal>))}
        </ul>
      </div>
    </section>
  )
}
