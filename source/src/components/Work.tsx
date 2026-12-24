import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Circle } from 'lucide-react'
import { projects, type Project } from '../data/site'
import { useInView } from '../hooks/useInView'
import { hasWebGL } from '../hooks/env'
import Reveal from './Reveal'
const CarScene = lazy(() => import('./3d/CarScene'))

// Full project view: cinematic stage, details and screenshots. Shown on projects.html.
export function ProjectDetail({ p }: { p: Project }) {
  const [ref, inView] = useInView<HTMLDivElement>(), [shot, setShot] = useState(0)
  const car = p.id === 'achota-drives', accent = p.accent ?? '#ff5a1f', words = p.title.split(' ')
  return (
    <article aria-labelledby={`${p.id}-h`}>
      {/* Cinematic stage: original 3D promotional render */}
      <div ref={ref} className="relative h-[78svh] min-h-[520px] overflow-hidden rounded-[32px]" style={{ background: '#070606', border: '1px solid var(--line)' }}>
        {car ? (hasWebGL() && inView && <Suspense fallback={null}><CarScene live={inView} /></Suspense>)
          : p.screenshots[0] && <img src={p.screenshots[0].src} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ opacity: p.id === 'fun-games-with-friends' ? .3 : .5 }} />}
        <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(7,6,6,.85) 0%,transparent 30%,transparent 55%,rgba(7,6,6,.95) 100%)' }} />
        <div className="absolute left-5 top-5 right-5 flex flex-wrap items-center justify-between gap-3 sm:left-8 sm:top-8 sm:right-8">
          <span className="label" style={{ color: car ? '#ff7a45' : accent }}>{p.category}</span>
          <span className="label flex items-center gap-2" style={{ color: '#e5e5e5' }}><Circle size={8} fill="#4ade80" color="#4ade80" />{p.status}</span>
        </div>
        <div className="absolute bottom-6 left-5 right-5 sm:bottom-10 sm:left-8 sm:right-8">
          <motion.h3 id={`${p.id}-h`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: [.2, .8, .2, 1] }}
            className="m-0" style={{ font: p.title.length > 14 ? '700 clamp(2.4rem,7vw,6.2rem)/.9 var(--o)' : '700 clamp(3rem,11vw,10rem)/.82 var(--o)', letterSpacing: '-.02em', color: '#fff' }}>
            {words.slice(0, -1).join(' ')}<br /><span style={{ WebkitTextStroke: `1.5px ${accent}`, color: 'transparent' }}>{words[words.length - 1]}</span>
          </motion.h3>
          <p className="label mt-4 mb-0" style={{ color: 'rgba(255,255,255,.55)', fontSize: '.6rem' }}>{car ? 'Promotional 3D render — not gameplay footage' : p.id === 'fun-games-with-friends' ? 'Screen capture of the live website' : 'Real in-game capture'}</p>
        </div>
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="m-0" style={{ font: '500 clamp(1.25rem,2vw,1.7rem)/1.4 var(--h)', color: 'var(--hi)' }}>{p.description}</p>
          <ul className="mt-8 mb-0 grid list-none gap-3 p-0 sm:grid-cols-2">{p.features.map(f => <li key={f} className="flex items-start gap-3"><span className="mt-[.6em] h-px w-5 shrink-0" style={{ background: accent }} />{f}</li>)}</ul>
          {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-10">{p.urlLabel ?? 'View project'} <ArrowUpRight size={16} /></a>}
        </Reveal>
        <Reveal delay={.1}>
          <div className="grid grid-cols-2 gap-6">
            <div><p className="label mb-2">Category</p><p className="m-0" style={{ color: 'var(--hi)' }}>{p.category}</p></div>
            <div><p className="label mb-2">Status</p><p className="m-0" style={{ color: 'var(--hi)' }}>{p.status}</p></div>
          </div>
          <p className="label mt-8 mb-3">Built with</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{p.tech.map(t => <li key={t} className="chip">{t}</li>)}</ul>
        </Reveal>
      </div>
      {p.screenshots.length > 0 && (
        <Reveal className="mt-16">
          <p className="label mb-4">{car ? 'Real in-game captures (development build)' : p.id === 'fun-games-with-friends' ? 'Screen captures of the live website' : 'Real in-game captures'}</p>
          <figure className="m-0">
            <div className="relative aspect-video overflow-hidden rounded-[24px]" style={{ border: '1px solid var(--line)' }}>
              {p.screenshots.map((s, i) => <img key={s.src} src={s.src} alt={s.caption} loading="lazy" decoding="async" width={1280} height={720}
                className="absolute inset-0 h-full w-full object-cover transition-all duration-700" style={{ opacity: i === shot ? 1 : 0, transform: i === shot ? 'scale(1)' : 'scale(1.04)' }} />)}
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm" style={{ color: 'var(--tx2)' }}>{p.screenshots[shot].caption}</span>
              <span className="flex gap-2">{p.screenshots.map((s, i) => (
                <button key={s.src} onClick={() => setShot(i)} aria-label={`Show screenshot ${i + 1}: ${s.caption}`} aria-pressed={i === shot}
                  className="h-14 w-24 overflow-hidden rounded-lg transition-all" style={{ outline: i === shot ? '2px solid var(--hi)' : '1px solid var(--line)', opacity: i === shot ? 1 : .55 }}>
                  <img src={s.src} alt="" className="h-full w-full object-cover" loading="lazy" /></button>))}</span>
            </figcaption>
          </figure>
        </Reveal>)}
    </article>
  )
}
export const thumbOf = (p: Project) => p.thumb ?? p.screenshots[0]?.src
export const newestFirst = () => [...projects].reverse()

// Small project card: poster, category, title. Opens the project on the projects page.
export function ProjectCard({ p, href }: { p: Project; href: string }) {
  const accent = p.accent ?? '#ff5a1f', th = thumbOf(p)
  return (<Reveal className="h-full"><a href={href} className="group glass flex h-full flex-col overflow-hidden rounded-[24px] transition-transform duration-500 hover:-translate-y-1" style={{ ['--acc' as string]: accent }}>
    <div className="relative aspect-video overflow-hidden" style={{ background: '#070606', borderBottom: '1px solid var(--line)' }}>
      {th && <img src={th} alt="" loading="lazy" decoding="async" width={1280} height={720} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
      <span className="label absolute left-4 top-4 rounded-full px-3 py-2" style={{ background: 'rgba(5,5,5,.72)', color: accent, fontSize: '.56rem', backdropFilter: 'blur(8px)' }}>{p.type ?? 'Project'}</span>
    </div>
    <div className="flex flex-1 flex-col p-6">
      <p className="label mb-3" style={{ fontSize: '.6rem' }}>{p.category}</p>
      <h3 className="m-0" style={{ font: '700 1.55rem/1.05 var(--h)', color: 'var(--hi)', letterSpacing: '-.02em' }}>{p.title}</h3>
      <p className="mt-3 mb-0 text-sm" style={{ color: 'var(--tx2)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.description}</p>
      <span className="label mt-auto flex items-center gap-2 pt-5" style={{ color: 'var(--hi)', fontSize: '.62rem' }}>Open project <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
    </div>
  </a></Reveal>)
}

// Home page: no project cards here, only a short invitation to the separate projects page.
export default function Work() {
  const games = projects.filter(p => p.type === 'Game').length, sites = projects.length - games
  return (
    <section id="work" className="sec" aria-labelledby="work-h">
      <div className="wrap">
        <Reveal><div className="rule"><span className="label">03 — Selected work</span></div></Reveal>
        <Reveal><a href="projects.html" className="group glass relative flex flex-col gap-10 overflow-hidden rounded-[32px] p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="work-h" className="h-sec">My <span className="chrome">projects</span></h2>
            <p className="lead mt-6 mb-0">Games and websites I have built, each with screenshots, features and a link to play.</p>
            <ul className="mt-8 mb-0 flex list-none flex-wrap gap-2 p-0">
              <li className="chip">{projects.length} projects</li><li className="chip">{games} games</li>{sites > 0 && <li className="chip">{sites} website{sites > 1 ? 's' : ''}</li>}
            </ul>
          </div>
          <span className="btn btn-solid self-start lg:self-auto">Explore projects <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
        </a></Reveal>
      </div>
    </section>
  )
}
