import { useCallback, useEffect, useMemo, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ThemeCtx, type Theme } from './hooks/env'
import { projects } from './data/site'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
import { ProjectCard, ProjectDetail, newestFirst } from './components/Work'

// projects.html: all projects as small cards. A card opens the full project (projects.html#id).
const readId = () => decodeURIComponent(location.hash.slice(1))
const BASE_TITLE = 'Projects — Krishna Sapkota'

export default function ProjectsApp() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || 'dark')
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('ks-theme', theme) } catch {}
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#050505' : '#ECECEE') }, [theme])
  const toggle = useCallback(() => setTheme(t => (t === 'dark' ? 'light' : 'dark')), [])
  const ctx = useMemo(() => ({ theme, toggle }), [theme, toggle])

  const [id, setId] = useState(readId)
  const [type, setType] = useState<'All' | 'Game' | 'Website'>('All')
  useEffect(() => { const on = () => { setId(readId()); scrollTo({ top: 0 }) }; addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, [])
  const list = newestFirst()
  const p = projects.find(x => x.id === id)
  useEffect(() => { document.title = p ? `${p.title} — Projects — Krishna Sapkota` : BASE_TITLE }, [p])
  const i = p ? list.indexOf(p) : -1, prev = i > 0 ? list[i - 1] : null, next = i >= 0 && i < list.length - 1 ? list[i + 1] : null
  const shown = list.filter(x => type === 'All' || x.type === type)
  const types = (['All', 'Game', 'Website'] as const).filter(t => t === 'All' || projects.some(x => x.type === t))

  return (
    <ThemeCtx.Provider value={ctx}>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="fixed left-3 top-[-60px] z-[95] rounded-lg px-4 py-2 focus:top-3" style={{ background: 'var(--hi)', color: 'var(--bg)' }}>Skip to content</a>
        <CustomCursor />
        <div className="noise" aria-hidden />
        <Navbar page="projects" />
        <main id="main">
          <section id="home" className="pt-32 pb-24 sm:pt-40">
            <div className="wrap">
              {p ? (<>
                <a href="#" onClick={e => { e.preventDefault(); history.pushState(null, '', location.pathname); setId(''); scrollTo({ top: 0 }) }} className="btn btn-ghost mb-10"><ArrowLeft size={16} /> All projects</a>
                <ProjectDetail key={p.id} p={p} />
                <nav aria-label="More projects" className="mt-24 grid gap-4 sm:grid-cols-2">
                  {prev ? <a href={`#${prev.id}`} className="glass rounded-[24px] p-6"><span className="label flex items-center gap-2"><ArrowLeft size={14} /> Newer project</span><span className="mt-3 block" style={{ font: '700 1.4rem/1.1 var(--h)', color: 'var(--hi)' }}>{prev.title}</span></a> : <span />}
                  {next && <a href={`#${next.id}`} className="glass rounded-[24px] p-6 text-right"><span className="label flex items-center justify-end gap-2">Older project <ArrowRight size={14} /></span><span className="mt-3 block" style={{ font: '700 1.4rem/1.1 var(--h)', color: 'var(--hi)' }}>{next.title}</span></a>}
                </nav>
              </>) : (<>
                <Reveal><div className="rule"><span className="label">Projects</span></div></Reveal>
                <Reveal><h1 className="h-sec">Things I've <span className="chrome">built</span></h1></Reveal>
                <Reveal delay={.1}><p className="lead mt-6">Open a project to see its screenshots, features and the tools I used, and play it on Fun Games With Friends.</p></Reveal>
                <Reveal delay={.15}><div className="mt-10 mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
                  {types.map(t => <button key={t} className={`chip ${type === t ? 'on' : ''}`} aria-pressed={type === t} onClick={() => setType(t)}>
                    {t === 'All' ? 'All' : t + 's'} <span style={{ opacity: .6 }}>{t === 'All' ? projects.length : projects.filter(x => x.type === t).length}</span></button>)}
                </div></Reveal>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{shown.map(x => <ProjectCard key={x.id} p={x} href={`#${x.id}`} />)}</div>
              </>)}
            </div>
          </section>
        </main>
        <Footer />
      </MotionConfig>
    </ThemeCtx.Provider>
  )
}
