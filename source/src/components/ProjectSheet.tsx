import { lazy, Suspense, useState } from 'react'
import { projects, type Project } from '../data/site'
import { hasWebGL } from '../hooks/env'
import Link from './Link'
const CarScene = lazy(() => import('./3d/CarScene'))

// One project, opened from the chakra.
export default function ProjectSheet({ p }: { p: Project }) {
  const [i, setI] = useState(0), at = projects.indexOf(p), prev = projects[at - 1], next = projects[at + 1], shot = p.screenshots[i], car = p.id === 'achota-drives' && hasWebGL()
  const [spin, setSpin] = useState(false)
  return (
    <article className="sheet" style={{ ['--ac' as string]: p.accent ?? '#ff7a2e' }}>
      <Link className="back" to={{ page: 'projects' }}>Back to the chakra</Link>
      <header><h1 tabIndex={-1}>{p.title}</h1><p>{p.category}. {p.status.replace(' · ', ', ')}.</p></header>
      <figure>
        <div className="view">{spin ? <Suspense fallback={null}><CarScene live /></Suspense> : shot && <img key={shot.src} src={shot.src} alt={shot.caption} width={1280} height={720} />}</div>
        <figcaption>{spin ? '3D render of an ACHOTA DRIVES car, not gameplay' : shot?.caption.replace(' — ', ', ')}</figcaption>
        <div className="strip">{p.screenshots.map((s, k) => <button key={s.src} aria-label={`Show picture ${k + 1}: ${s.caption}`} aria-pressed={!spin && k === i} onClick={() => { setSpin(false); setI(k) }}><img src={s.src} alt="" loading="lazy" width={160} height={90} /></button>)}
          {car && <button className="three" aria-pressed={spin} onClick={() => setSpin(true)}>See the car in 3D</button>}</div>
      </figure>
      <div className="story">
        <p className="long">{p.description}</p>
        {p.url && <a className="btn" href={p.url} target="_blank" rel="noopener">{p.urlLabel ?? 'Visit'}</a>}
      </div>
      <div className="facts"><h2>What it does</h2><ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul><h2>Built with</h2><p>{p.tech.join(', ')}</p></div>
      <nav className="around" aria-label="More projects">{prev ? <Link to={{ page: 'projects', project: prev.id }}><span>Previous</span>{prev.title}</Link> : <i />}{next && <Link to={{ page: 'projects', project: next.id }}><span>Next</span>{next.title}</Link>}</nav>
    </article>)
}
