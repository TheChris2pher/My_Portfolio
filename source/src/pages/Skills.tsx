import { useState } from 'react'
import { projects, skills } from '../data/site'
import Link from '../components/Link'

// The armoury. Every tool is an arrow in a quiver, and its length shows how many projects it was used in.
const same: Record<string, string> = { 'Canvas 2D': 'Canvas', WebSockets: 'WebSocket' }
const norm = (t: string) => same[t] ?? t
const used = (t: string) => projects.filter(p => p.tech.some(x => norm(x) === t))
const listed = new Set(skills.flatMap(g => g.items))
const extra = [...new Set(projects.flatMap(p => p.tech.map(norm)))].filter(t => !listed.has(t))
const most = (items: string[]) => [...items].sort((a, b) => used(b).length - used(a).length)
const quivers = [...skills, ...(extra.length ? [{ group: 'Also used', items: extra }] : [])].map(q => ({ ...q, items: most(q.items) }))

export default function Skills() {
  const [on, setOn] = useState(skills[0].items[0]), ps = used(on)
  return (
    <div className="armoury">
      <header><h1 tabIndex={-1}>Skills</h1><p>What I build with, most used first. The longer the arrow, the more of my {projects.length} projects it went into.</p></header>
      <div className="rack">
        {quivers.map(q => <section key={q.group} className="quiver"><h2><span>{q.group}</span></h2><ul>
          {q.items.map(t => { const n = used(t).length; return <li key={t}><button className={on === t ? 'on' : ''} aria-pressed={on === t} style={{ ['--len' as string]: n ? .52 + .48 * n / projects.length : .58 }} onMouseEnter={() => setOn(t)} onFocus={() => setOn(t)} onClick={() => setOn(t)}><span>{t}</span>{n > 0 && <small>{n} {n > 1 ? 'projects' : 'project'}</small>}</button></li> })}
        </ul></section>)}
      </div>
      <section className="where" aria-live="polite"><h2>{on}</h2>{ps.length ? <p>Used in {ps.map((p, i) => <span key={p.id}>{i ? ', ' : ''}<Link to={{ page: 'projects', project: p.id }}>{p.title}</Link></span>)}.</p> : <p>A tool I work with and explore.</p>}</section>
    </div>)
}
