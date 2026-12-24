import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { person } from '../data/site'
import { useTheme } from '../hooks/env'

// Fun Games With Friends, shown as an extra link in the menu.
const GAMES_URL = 'https://chris2pr.com/fun-games-with-friends/'
const LINKS = [{ id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'work', label: 'Projects' }, { id: 'skills', label: 'Skills' }, { id: 'contact', label: 'Contact' }]
// Sections that belong to a nav item (for the active indicator).
const OWNER: Record<string, string> = { home: 'home', about: 'about', create: 'about', work: 'work', achievements: 'work', skills: 'skills', process: 'skills', contact: 'contact' }

// page: on projects.html the links go back to the home page sections.
export default function Navbar({ page = 'home' }: { page?: 'home' | 'projects' }) {
  const href = (id: string) => id === 'work' ? 'projects.html' : page === 'home' ? `#${id}` : `index.html#${id}`
  const { theme, toggle } = useTheme()
  const [active, setActive] = useState(page === 'projects' ? 'work' : 'home'), [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(OWNER[e.target.id] ?? 'home') }), { rootMargin: '-45% 0px -50% 0px' })
    if (page === 'home') document.querySelectorAll('main section[id]').forEach(s => io.observe(s))
    const sc = () => setScrolled(scrollY > 40); sc(); addEventListener('scroll', sc, { passive: true })
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', esc)
    return () => { io.disconnect(); removeEventListener('scroll', sc); removeEventListener('keydown', esc) }
  }, [page])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-5">
      <nav aria-label="Main" className={`glass flex w-full max-w-[1180px] items-center justify-between rounded-full transition-all duration-500 ${scrolled ? 'px-4 py-2' : 'px-5 py-3 sm:px-7 sm:py-4'}`}>
        <a href={page === 'home' ? '#home' : 'index.html'} className="flex items-center gap-3" aria-label={`${person.name}, back to top`}>
          <span className="chrome" style={{ font: '700 1.35rem/1 var(--h)', letterSpacing: '-.04em' }}>{person.initials}</span>
          <span className="hidden md:inline label" style={{ color: 'var(--tx)' }}>{person.display}</span>
        </a>
        <ul className="hidden items-center gap-1 sm:flex">
          {LINKS.map(l => (
            <li key={l.id}>
              <a href={href(l.id)} aria-current={active === l.id ? 'true' : undefined}
                className="relative block px-4 py-2 label transition-colors" style={{ color: active === l.id ? 'var(--hi)' : 'var(--tx2)', fontSize: '.66rem' }}>
                {active === l.id && <motion.span layoutId="navpill" className="absolute inset-0 rounded-full" style={{ background: 'color-mix(in srgb,var(--hi) 10%,transparent)', border: '1px solid var(--line2)' }} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="relative">{l.label}</span>
              </a>
            </li>))}
          <li>
            <a href={GAMES_URL} target="_blank" rel="noopener" className="ml-1 block rounded-full px-4 py-2 label transition-colors"
              style={{ color: 'var(--hi)', fontSize: '.66rem', border: '1px solid var(--line2)' }}>Play Games ↗</a>
          </li>
        </ul>
        <div className="flex items-center gap-1">
          <button onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-[color-mix(in_srgb,var(--hi)_10%,transparent)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: .25 }}>
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <button className="grid h-10 w-10 place-items-center rounded-full sm:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="fixed inset-0 -z-10 flex flex-col justify-center gap-2 px-8" style={{ background: 'var(--bg)' }}
            initial={{ clipPath: 'circle(0% at 92% 4%)' }} animate={{ clipPath: 'circle(150% at 92% 4%)' }} exit={{ clipPath: 'circle(0% at 92% 4%)' }} transition={{ duration: .6, ease: [.76, 0, .24, 1] }}>
            {LINKS.map((l, i) => (
              <motion.a key={l.id} href={href(l.id)} onClick={() => setOpen(false)} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .15 + i * .06 }}
                className="flex items-baseline gap-4" style={{ font: '700 clamp(2.6rem,12vw,4rem)/1.1 var(--h)', letterSpacing: '-.04em', color: active === l.id ? 'var(--hi)' : 'var(--tx2)' }}>
                <span className="label">0{i + 1}</span>{l.label}
              </motion.a>))}
            <motion.a href={GAMES_URL} target="_blank" rel="noopener" onClick={() => setOpen(false)} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .15 + LINKS.length * .06 }}
              className="flex items-baseline gap-4" style={{ font: '700 clamp(2.6rem,12vw,4rem)/1.1 var(--h)', letterSpacing: '-.04em', color: 'var(--hi)' }}>
              <span className="label">0{LINKS.length + 1}</span>Play Games ↗
            </motion.a>
          </motion.div>)}
      </AnimatePresence>
    </header>
  )
}
