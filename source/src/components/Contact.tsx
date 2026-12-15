import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react'
import { person, socials } from '../data/site'
import Reveal from './Reveal'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email) }
    catch { const t = document.createElement('textarea'); t.value = person.email; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove() }
    setCopied(true); setTimeout(() => setCopied(false), 2200)
  }
  const links = socials.filter(s => s.url.trim())
  return (
    <section id="contact" className="sec relative overflow-hidden" aria-labelledby="contact-h">
      {/* Animated background: drifting metallic light + perspective grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div className="absolute -left-1/4 top-0 h-[120%] w-[150%]" style={{ background: 'conic-gradient(from 180deg at 50% 50%,transparent 0deg,color-mix(in srgb,var(--silver) 16%,transparent) 60deg,transparent 120deg,color-mix(in srgb,var(--accent) 14%,transparent) 220deg,transparent 300deg)', filter: 'blur(60px)' }}
          animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 40, ease: 'linear' }} />
        <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ backgroundImage: 'linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px)', backgroundSize: '64px 64px', transform: 'perspective(500px) rotateX(60deg)', transformOrigin: 'bottom', maskImage: 'linear-gradient(transparent,#000)' }} />
      </div>
      <div className="wrap relative">
        <Reveal><div className="rule"><span className="label">07 — Contact</span></div></Reveal>
        <Reveal><h2 id="contact-h" className="h-sec max-w-[16ch]">Have something <span className="chrome">interesting</span> in mind?</h2></Reveal>
        <Reveal delay={.1}><p className="lead mt-6">Let's turn great ideas into something real.</p></Reveal>
        <Reveal delay={.15}>
          <a href={`mailto:${person.email}`} className="group mt-12 inline-flex items-center gap-4 break-all" style={{ font: '700 clamp(1.4rem,4.6vw,4rem)/1.05 var(--h)', letterSpacing: '-.03em', color: 'var(--hi)' }}>
            {person.email}<ArrowUpRight className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={40} />
          </a>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={`mailto:${person.email}`} className="btn btn-solid"><Mail size={16} /> Send an email</a>
            <button onClick={copy} className="btn btn-ghost" aria-live="polite">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied!' : 'Copy email'}</button>
          </div>
          {links.length > 0 && <ul className="mt-12 flex list-none flex-wrap gap-3 p-0">{links.map(s => (
            <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="chip !px-5 !py-3">{s.name}<ArrowUpRight size={14} /></a></li>))}</ul>}
        </Reveal>
      </div>
      <AnimatePresence>{copied && (
        <motion.div role="status" className="glass fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-6 py-3 label" style={{ color: 'var(--hi)' }}
          initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>Email copied to clipboard</motion.div>)}</AnimatePresence>
    </section>
  )
}
