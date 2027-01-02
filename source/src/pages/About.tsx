import { aboutMe, areas, person, process, projects } from '../data/site'
import Feather from '../components/Feather'
import Link from '../components/Link'

// About: one quiet reading column, with Krishna's feather and flute beside it.
const shown = aboutMe.show.map(id => projects.find(p => p.id === id)).filter(p => !!p)
const nice = (t: string) => t === t.toUpperCase() ? t.toLowerCase().replace(/(^|[\s:])\S/g, c => c.toUpperCase()) : t
export default function About() {
  return (
    <div className="me">
      <div className="plume"><Feather /></div>
      <article>
        <h1 tabIndex={-1}>{aboutMe.hello}</h1>
        <p className="lead">{aboutMe.lead}</p>
        <p>{aboutMe.more}</p>
        <div className="pics">{shown.map(p => <Link key={p.id} to={{ page: 'projects', project: p.id }}><img src={p.thumb ?? p.screenshots[0].src} alt="" width={640} height={360} loading="lazy" /><span>{nice(p.title)}</span></Link>)}</div>
        <h2>What I make</h2>
        <dl>{areas.map(a => <div key={a.n}><dt>{a.title}</dt><dd>{a.text}</dd></div>)}</dl>
        <h2>How I work</h2>
        <ol>{process.map(s => <li key={s.n}><b>{s.title}</b><span>{s.text}</span></li>)}</ol>
        <p className="motto">{person.philosophy}</p>
        <div className="row"><Link className="btn" to={{ page: 'projects' }}>See my projects</Link><Link className="btn line" to={{ page: 'contact' }}>Get in touch</Link></div>
      </article>
    </div>)
}
