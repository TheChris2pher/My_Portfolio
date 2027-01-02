import { person, projects } from '../data/site'
import { isTouch, useNav, type PageProps } from '../hooks/env'
import Mandala from '../components/Mandala'

const site = projects.find(p => p.type === 'Website')
export default function Home({ layout }: PageProps) {
  const { flare } = useNav(), a = layout.archer, size = a.unit * 18.6
  return (<>
    <div className="aura" style={{ left: a.x + a.unit * .6, top: a.y - a.unit * 13.6, width: size, height: size }}><Mandala flare={flare} /></div>
    <header className="home-name">
      <h1 tabIndex={-1}><span>{person.name.split(' ')[0]}</span> <span>{person.name.split(' ').slice(1).join(' ')}</span></h1>
      <p className="home-line">{person.tagline[0]}, web and game developer, vibe coder</p>
      <p className="home-say">{person.statement}</p>
      <div className="home-do">{site?.url && <a className="btn" href={site.url} target="_blank" rel="noopener">Play my games</a>}</div>
    </header>
    <footer className="home-foot"><p>{isTouch() ? 'Tap a target. He will shoot it.' : 'Move your mouse to aim. Click a target to shoot.'}</p><a className="quiet" href="privacy.html">Privacy policy</a></footer>
  </>)
}
