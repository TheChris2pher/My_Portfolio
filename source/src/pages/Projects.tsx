import { useCallback, useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../data/site'
import { hasWebGL, pointer, reducedMotion, useNav, type PageProps } from '../hooks/env'
import Chakra from '../components/Chakra'
import type { Spot, Wheel3D } from '../stage/Wheel'
import Link from '../components/Link'
import ProjectSheet from '../components/ProjectSheet'

const games = projects.filter(p => p.type !== 'Website'), hub = projects.find(p => p.type === 'Website')
const N = games.length, STEP = 360 / N, mod = (a: number, m: number) => ((a % m) + m) % m
const thumb = (p: Project) => p.thumb ?? p.screenshots[0]?.src
const firstSentence = (t: string) => t.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? t

export default function Projects({ route, layout, live }: PageProps) {
  const p = projects.find(x => x.id === route.project)
  return p ? <ProjectSheet key={p.id} p={p} /> : <Wheel layout={layout} live={live} last={route.project} />
}

// The rolling chakra. Games ride on the rim; Fun Games With Friends is the hub and never turns.
let remembered = 0
function Wheel({ layout, live }: { layout: PageProps['layout']; live: boolean; last?: string }) {
  const { open } = useNav(), still = reducedMotion()
  const focus = layout.mode === 'dock' ? 90 : 0                // where a game is "chosen": right side, or the bottom on phones
  const [sel, setSel] = useState<number | 'hub'>(remembered), [roll, setRoll] = useState(!still)
  const [flat, setFlat] = useState(() => !hasWebGL()), [made, setMade] = useState(false), cv = useRef<HTMLCanvasElement>(null), wheel = useRef<Wheel3D | null>(null), spots = useRef<Spot[]>([])
  const box = useRef<HTMLDivElement>(null), disc = useRef<HTMLDivElement>(null), ground = useRef<HTMLDivElement>(null), riders = useRef<(HTMLElement | null)[]>([])
  const s = useRef({ rot: focus - remembered * STEP - (still ? 0 : 200), to: focus - remembered * STEP, vel: 0, drag: false, a0: 0, lastA: 0, moved: 0, hold: 0, enter: still ? 1 : 0, sel: remembered as number, hub: false })
  s.current.hub = sel === 'hub'
  const p = sel === 'hub' ? hub! : games[sel]

  const rollTo = useCallback((i: number) => { const q = s.current, base = focus - i * STEP; q.to = base + 360 * Math.round((q.rot - base) / 360); q.sel = mod(i, N); remembered = q.sel; setSel(q.sel) }, [focus])
  // a step turns the wheel clockwise (+1), like a wheel rolling to the right, or back again (-1)
  const step = useCallback((d: number) => { const q = s.current; q.to += d * STEP; q.sel = mod(q.sel - d, N); remembered = q.sel; setSel(q.sel) }, [])

  // the 3D wheel; if it cannot start, a flat drawing of the chakra is used instead
  useEffect(() => {
    if (flat) return
    let dead = false
    import('../stage/Wheel').then(({ Wheel3D }) => { if (dead || !cv.current) return; wheel.current = new Wheel3D(cv.current, games.map(g => ({ img: thumb(g)!, accent: g.accent ?? '#ff7a2e' }))); setMade(true) }).catch(() => { if (!dead) setFlat(true) })
    return () => { dead = true; wheel.current?.dispose(); wheel.current = null }
  }, [flat])
  const ready = made || flat

  useEffect(() => {
    if (!live || !ready) return
    let raf = 0, last = 0, mx = 0, my = 0
    const q = s.current; q.to = focus - q.sel * STEP + 360 * Math.round((q.rot - focus + q.sel * STEP) / 360)
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick); const dt = Math.min(.04, last ? (now - last) / 1000 : .016); last = now
      if (!q.drag) { q.vel += ((q.to - q.rot) * 26 - q.vel * 8.6) * dt; q.rot += q.vel * dt; if (still) { q.rot = q.to; q.vel = 0 } }
      q.enter += (1 - q.enter) * (1 - Math.exp(-3.4 * dt))
      const el = box.current; if (!el) return
      const R = el.clientWidth / 2, slide = (q.enter - 1) * (R * 2 + 300)
      el.style.transform = `translateX(${slide.toFixed(1)}px)`
      const turn = q.rot + (q.enter - 1) * 320, W = wheel.current; if (disc.current) disc.current.style.transform = `rotate(${turn.toFixed(2)}deg)`
      if (W) { const k = Math.min(1, dt * 4); mx += ((still ? 0 : pointer.x) - mx) * k; my += ((still ? 0 : pointer.y) - my) * k; W.render(dt, turn, focus, q.hub ? -1 : q.sel, mx, my, spots.current) }
      if (ground.current) ground.current.style.backgroundPositionX = `${(-(q.rot * Math.PI / 180) * R * .5).toFixed(1)}px`
      riders.current.forEach((r, i) => { if (!r) return; const s = W && spots.current[i]; if (s) { r.style.transform = `translate(-50%,-50%) translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) scale(${s.k.toFixed(3)})`; r.style.zIndex = s.k > 1.15 ? '3' : '1'; return }
        const a = mod(i * STEP + q.rot + (q.enter - 1) * 320 - focus + 180, 360) - 180, rad = (a + focus) * Math.PI / 180, near = Math.max(0, 1 - Math.abs(a) / (STEP * .8)), k = 1 + near * .5
        r.style.transform = `translate(-50%,-50%) translate(${(Math.cos(rad) * R * .7).toFixed(1)}px,${(Math.sin(rad) * R * .7).toFixed(1)}px) scale(${k.toFixed(3)})`; r.style.zIndex = near > .3 ? '3' : '1' })
    }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [live, focus, still, ready])
  useEffect(() => { if (!roll || !live || sel === 'hub') return; const t = setInterval(() => { if (!s.current.drag && !s.current.hold && !document.hidden) step(1) }, 3600); return () => clearInterval(t) }, [roll, live, step, sel])
  // mouse wheel and arrow keys
  useEffect(() => {
    if (!live || layout.mode === 'dock') return
    let wait = 0
    const wheel = (e: WheelEvent) => { const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (Math.abs(d) < 4 || e.timeStamp < wait) return; wait = e.timeStamp + 260; setRoll(false); step(d > 0 ? 1 : -1) }
    addEventListener('wheel', wheel, { passive: true }); return () => removeEventListener('wheel', wheel)
  }, [live, step, layout.mode])
  useEffect(() => { if (!live) return; const key = (e: KeyboardEvent) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); setRoll(false); step(d) } }; addEventListener('keydown', key); return () => removeEventListener('keydown', key) }, [live, step])

  const angle = (e: React.PointerEvent) => { const b = box.current!.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180 / Math.PI }
  const down = (e: React.PointerEvent) => { const q = s.current; q.drag = true; q.lastA = angle(e); q.moved = 0; q.vel = 0 }
  const move = (e: React.PointerEvent) => { const q = s.current; if (!q.drag) return; const a = angle(e), d = mod(a - q.lastA + 180, 360) - 180; q.lastA = a; q.rot += d; q.moved += Math.abs(d); q.vel = d * 40
    if (q.moved > 3 && !box.current!.hasPointerCapture(e.pointerId)) { box.current!.setPointerCapture(e.pointerId); setRoll(false) }
    const i = mod(Math.round((focus - q.rot) / STEP), N); if (q.moved > 3 && i !== q.sel) { q.sel = i; remembered = i; setSel(i) } }
  const up = () => { const q = s.current; if (!q.drag) return; q.drag = false; if (q.moved > 3) rollTo(Math.round((focus - q.rot - q.vel * .12) / STEP)); else q.vel = 0 }
  const pick = (i: number | 'hub', e: React.MouseEvent) => { if (s.current.moved > 3) return; setRoll(false); if (i === sel) open({ page: 'projects', project: p.id }, { x: e.clientX, y: e.clientY }); else if (i === 'hub') setSel('hub'); else rollTo(i) }

  return (
    <div className="chakra-page">
      <h1 tabIndex={-1}>Projects</h1>
      <div className={`wheel ${flat ? 'flat' : 'solid'} ${ready ? 'up' : ''}`} ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {flat ? <><div className="disc" ref={disc}><Chakra n={N} /></div><div className="gleam" /></> : <canvas ref={cv} className="wheel3d" aria-hidden />}
        {games.map((g, i) => <button key={g.id} ref={el => { riders.current[i] = el }} className={`rider ${sel === i ? 'on' : ''}`} style={{ ['--ac' as string]: g.accent ?? '#ff7a2e' }} onClick={e => pick(i, e)} aria-label={sel === i ? `Open ${g.title}` : `Show ${g.title}`} aria-pressed={sel === i}>
          {flat && <img src={thumb(g)} alt="" width={320} height={180} draggable={false} />}</button>)}
        {hub && <button className={`hub ${sel === 'hub' ? 'on' : ''}`} onClick={e => pick('hub', e)} aria-label={sel === 'hub' ? `Open ${hub.title}` : `Show ${hub.title}, my website for all these games`} aria-pressed={sel === 'hub'}>
          <b>Fun Games With Friends</b><span>all {N} games</span></button>}
      </div>
      <section className="chosen" aria-live={roll ? 'off' : 'polite'} onPointerEnter={() => { s.current.hold = 1 }} onPointerLeave={() => { s.current.hold = 0 }} style={{ ['--ac' as string]: p.accent ?? '#ff7a2e' }}>
        <h2>{p.title}</h2><p className="kind">{p.category}</p><p className="desc">{firstSentence(p.description)}</p>
        <div className="row"><Link className="btn" to={{ page: 'projects', project: p.id }}>Open project</Link>{p.url && <a className="btn line" href={p.url} target="_blank" rel="noopener">{p.type === 'Website' ? 'Visit website' : 'Play'}</a>}</div>
        <div className="row turn"><button onClick={() => { setRoll(false); step(-1) }} aria-label="Roll back">‹</button><button onClick={() => { if (sel === 'hub') rollTo(s.current.sel); setRoll(!roll) }}>{roll ? 'Stop rolling' : 'Keep rolling'}</button><button onClick={() => { setRoll(false); step(1) }} aria-label="Roll forward">›</button></div>
      </section>
      <div className="ground" ref={ground} aria-hidden />
    </div>)
}
