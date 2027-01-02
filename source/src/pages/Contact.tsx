import { lazy, Suspense, useRef, useState } from 'react'
import { person, socials } from '../data/site'
import { hasWebGL, type PageProps } from '../hooks/env'
const Conch = lazy(() => import('../components/Conch'))

// A soft conch note made in the browser: no sound file needed.
function note() {
  try {
    const A = new AudioContext(), t = A.currentTime, out = A.createGain(), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 3
    lp.frequency.setValueAtTime(260, t); lp.frequency.linearRampToValueAtTime(900, t + .8); lp.frequency.linearRampToValueAtTime(300, t + 2.6)
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.13, t + .5); out.gain.setValueAtTime(.13, t + 1.6); out.gain.linearRampToValueAtTime(0, t + 2.8)
    for (const [f, type, g] of [[233, 'sawtooth', .5], [234.6, 'triangle', .7], [466, 'sine', .25]] as const) { const o = A.createOscillator(), k = A.createGain(); o.type = type; o.frequency.setValueAtTime(f * .94, t); o.frequency.linearRampToValueAtTime(f, t + .45); k.gain.value = g; o.connect(k).connect(lp); o.start(t); o.stop(t + 2.9) }
    lp.connect(out).connect(A.destination); setTimeout(() => A.close(), 3200)
  } catch { /* no sound on this device */ }
}

export default function Contact({ live }: PageProps) {
  const [blow, setBlow] = useState(0), [copied, setCopied] = useState(false), busy = useRef(0)
  const sound = () => { if (Date.now() < busy.current) return; busy.current = Date.now() + 2800; setBlow(b => b + 1); note() }
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email) } catch { const t = document.createElement('textarea'); t.value = person.email; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove() }
    setCopied(true); setTimeout(() => setCopied(false), 2200)
  }
  return (
    <div className="sea">
      <div className="waves" aria-hidden />
      <div className="horn">
        <div className="rings" aria-hidden key={blow} data-blow={blow > 0}>{[0, 1, 2, 3].map(i => <i key={i} style={{ ['--i' as string]: i }} />)}</div>
        <button onClick={sound} aria-label="Blow the conch (plays a sound)">{hasWebGL() && <Suspense fallback={null}><Conch live={live} blow={blow} /></Suspense>}</button>
      </div>
      <div className="call">
        <h1 tabIndex={-1}>Get in touch</h1>
        <p>Have something interesting in mind? Let's turn great ideas into something real.</p>
        <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
        <div className="row"><a className="btn" href={`mailto:${person.email}`}>Send an email</a><button className="btn line" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy address'}</button></div>
        <ul>{socials.filter(s => s.url.trim()).map(s => <li key={s.name}><a href={s.url} target="_blank" rel="noopener">{s.name}</a></li>)}</ul>
        <p className="hint">Click the conch to hear it.</p>
      </div>
    </div>)
}
