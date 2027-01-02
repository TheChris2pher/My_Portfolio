import { useCallback, useEffect, useRef, useState } from 'react'
import { person, projects } from './data/site'
import { hasWebGL, NavCtx, reducedMotion } from './hooks/env'
import { hrefOf, pushRoute, readRoute, same, type Route } from './router'
import { LABEL, layoutFor, PAGES, type Page } from './stage/layout'
import type { Stage } from './stage/Stage'
import { paintFeather } from './components/Feather'
import Backdrop from './components/Backdrop'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Contact from './pages/Contact'

const VIEW = { home: Home, about: About, projects: Projects, skills: Skills, contact: Contact }
type Layer = { key: number; route: Route; from?: { x: number; y: number } }

export default function App() {
  const [top, setTop] = useState<Layer>(() => ({ key: 0, route: readRoute() })), page = top.route.page
  const [out, setOut] = useState<'' | 'out' | 'turn'>(''), wait = useRef(0)
  const [size, setSize] = useState(() => ({ W: innerWidth, H: innerHeight }))
  const [flare, setFlare] = useState(0), [seen, setSeen] = useState(false)
  const [flat, setFlat] = useState(() => !hasWebGL())
  const canvas = useRef<HTMLCanvasElement>(null), stage = useRef<Stage | null>(null), key = useRef(0), now = useRef(top.route), moved = useRef(false)
  const L = layoutFor(size.W, size.H, page)

  // --- the 3D stage is loaded after the text, so the page shows up quickly
  useEffect(() => {
    if (flat) return
    let dead = false
    import('./stage/Stage').then(async ({ openStage }) => { const s = await openStage(canvas.current!, reducedMotion()); if (dead) return s.dispose()
      stage.current = s; s.resize(innerWidth, innerHeight); s.setPage(now.current.page, true); setSeen(true); setTimeout(() => { import('./stage/Wheel'); paintFeather() }, 1800) }).catch(() => { if (!dead) setFlat(true) })
    return () => { dead = true; stage.current?.dispose(); stage.current = null }
  }, [flat])
  useEffect(() => { const f = () => { setSize({ W: innerWidth, H: innerHeight }); stage.current?.resize(innerWidth, innerHeight) }; addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  useEffect(() => {
    const p = projects.find(x => x.id === top.route.project)
    document.title = page === 'home' ? `${person.name}, student and game developer` : `${p ? p.title : LABEL[page]} | ${person.name}`
  }, [page, top.route.project])

  const at = useRef({ x: 0, y: 0 }), swap = useRef(() => {})
  swap.current = () => { clearTimeout(wait.current); if (!out) return; const to = now.current; setTop({ key: ++key.current, route: to, from: at.current }); stage.current?.setPage(to.page, true); setOut('') }
  // --- open a page: the old one fades away completely, and only then does the new one appear.
  // There is never more than one page on the screen.
  const open = useCallback((r: Route, from?: { x: number; y: number }, push = true) => {
    if (same(now.current, r)) return
    const moves = top.route.page !== r.page; now.current = r; moved.current = true
    if (push) pushRoute(r)
    at.current = from ?? { x: innerWidth / 2, y: innerHeight / 2 }; setOut(moves ? 'out' : 'turn')
    clearTimeout(wait.current); wait.current = window.setTimeout(() => swap.current(), 900)   // only if the fade never reports back
  }, [top.route.page])
  useEffect(() => () => clearTimeout(wait.current), [])
  useEffect(() => { const back = () => open(readRoute(), undefined, false); addEventListener('popstate', back); return () => removeEventListener('popstate', back) }, [open])
  useEffect(() => { if (moved.current) document.querySelector<HTMLElement>(`[data-layer="${top.key}"] h1`)?.focus({ preventScroll: true }) }, [top.key, top.route.project])

  const shoot = (i: number) => {
    const to: Route = { page: PAGES[i] }, t = L.targets[i]
    const land = () => { if (to.page === 'home' && now.current.page === 'home') setFlare(n => n + 1); else open(to, { x: t.x, y: t.y }) }
    if (stage.current) stage.current.shoot(i, land); else land()
  }

  const P = VIEW[page]
  return (
    <NavCtx.Provider value={{ open, flare }}>
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.querySelector<HTMLElement>('main h1')?.focus() }}>Skip to content</a>
      <Backdrop calm={page !== 'home'} />
      <main id="main">
        <div key={top.key} data-layer={top.key} className={`page pg-${page} ${out ? 'leaving' : top.from ? 'arrive' : ''}`} inert={!!out} onAnimationEnd={e => { if (e.animationName === 'leave') swap.current() }} style={top.from && { transformOrigin: `${top.from.x}px ${top.from.y}px` }}>
          <P route={top.route} layout={L} live={!out} />
        </div>
      </main>
      <nav aria-label="Main" className={`targets ${L.mode} on-${page} ${flat ? 'flat' : ''} ${out}`}>
        {PAGES.map((p, i) => { const t = L.targets[i]; return (
          <a key={p} href={hrefOf({ page: p })} aria-current={page === p ? 'page' : undefined} style={{ transform: `translate(${t.x}px,${t.y}px)`, ['--r' as string]: t.r + 'px' }}
            onPointerEnter={e => e.pointerType === 'mouse' && stage.current?.setHover(i)} onPointerLeave={() => stage.current?.setHover(-1)} onFocus={e => e.currentTarget.matches(':focus-visible') && stage.current?.setHover(i)} onBlur={() => stage.current?.setHover(-1)}
            onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); shoot(i) }}>
            <i aria-hidden /><span>{LABEL[p]}</span>
          </a>) })}
      </nav>
      <canvas ref={canvas} className={`stage3d ${seen ? 'on' : ''} ${out}`} aria-hidden />
    </NavCtx.Provider>
  )
}
