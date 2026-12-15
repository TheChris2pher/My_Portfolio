import { useCallback, useEffect, useMemo, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ThemeCtx, type Theme } from './hooks/env'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import Hero from './components/Hero'
import About from './components/About'
import WhatICreate from './components/WhatICreate'
import Work from './components/Work'
import Skills from './components/Skills'
import Process from './components/Process'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || 'dark')
  const [ready, setReady] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('ks-theme', theme) } catch {}
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#050505' : '#ECECEE') }, [theme])
  const toggle = useCallback(() => setTheme(t => (t === 'dark' ? 'light' : 'dark')), [])
  const ctx = useMemo(() => ({ theme, toggle }), [theme, toggle])
  const done = useCallback(() => setReady(true), [])
  return (
    <ThemeCtx.Provider value={ctx}>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="fixed left-3 top-[-60px] z-[95] rounded-lg px-4 py-2 focus:top-3" style={{ background: 'var(--hi)', color: 'var(--bg)' }}>Skip to content</a>
        <LoadingScreen onDone={done} />
        <CustomCursor />
        <div className="noise" aria-hidden />
        <Navbar />
        <main id="main">
          <Hero ready={ready} />
          <About /><WhatICreate /><Work /><Achievements /><Skills /><Process /><Contact />
        </main>
        <Footer />
      </MotionConfig>
    </ThemeCtx.Provider>
  )
}
