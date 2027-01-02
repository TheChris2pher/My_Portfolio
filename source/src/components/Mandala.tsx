import { memo } from 'react'
// The glowing wheel behind the archer. Three layers turn at different speeds. Round its edge runs Krishna's
// advice to Arjuna (Bhagavad Gita 2.47): you have a right to your actions, never to their fruits.
const GITA = 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।  मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥  '
const P = (r: number, d: number) => { const a = d * Math.PI / 180; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}` }
const all = (n: number, f: (i: number, a: number) => string) => Array.from({ length: n }, (_, i) => f(i, i * 360 / n)).join('')
const petals = (n: number, r0: number, r1: number, w: number) => all(n, (_, a) => `M${P(r0, a - w)}Q${P((r0 + r1) / 2 + 8, a - w * 1.15)} ${P(r1, a)}Q${P((r0 + r1) / 2 + 8, a + w * 1.15)} ${P(r0, a + w)}`)
const tri = (r: number, d: number) => `M${P(r, d)}L${P(r, d + 120)}L${P(r, d + 240)}Z`

export default memo(function Mandala({ flare = 0 }: { flare?: number }) {
  return (
    <div className="mandala" aria-hidden>
      <svg viewBox="-500 -500 1000 1000" className="m1">
        <circle r="492" /><circle r="484" className="thin" /><circle r="428" /><circle r="420" className="thin" />
        <path id="gita" d="M0-441A441 441 0 1 1-.1-441" className="none" /><text><textPath href="#gita">{GITA + GITA}</textPath></text>
      </svg>
      <svg viewBox="-500 -500 1000 1000" className="m2">
        <path d={petals(24, 372, 414, 6.6)} /><path className="thin" d={petals(24, 374, 402, 4)} /><circle r="370" /><circle r="362" className="thin" />
        {Array.from({ length: 48 }, (_, i) => <circle key={i} className="dot" cx={Math.cos(i / 48 * 6.2832) * 346} cy={Math.sin(i / 48 * 6.2832) * 346} r={i % 4 ? 2.4 : 5} />)}<circle r="330" /><path className="thin" d={all(96, (i, a) => `M${P(330, a)}L${P(i % 8 ? 320 : 306, a)}`)} />
      </svg>
      <svg viewBox="-500 -500 1000 1000" className="m3">
        <path d={petals(12, 246, 302, 12.5)} /><path className="thin" d={petals(12, 248, 286, 8)} /><circle r="244" /><circle r="236" className="thin" />
        <path d={tri(236, -90) + tri(236, 90)} /><path className="thin" d={tri(206, -90) + tri(206, 90)} /><circle r="116" /><path d={petals(8, 62, 112, 18)} /><circle r="60" className="thin" />
      </svg>
      {flare > 0 && <i key={flare} className="flash" />}
    </div>)
})
