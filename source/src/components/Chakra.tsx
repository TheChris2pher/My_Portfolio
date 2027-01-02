import { memo } from 'react'
// Krishna's chakra, drawn flat with ink lines. n = number of games on the rim.
const P = (r: number, deg: number) => { const a = deg * Math.PI / 180; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}` }
export default memo(function Chakra({ n }: { n: number }) {
  const step = 360 / n, teeth = n * 3, ts = 360 / teeth
  return (
    <svg viewBox="-500 -500 1000 1000" aria-hidden>
      <defs>
        <radialGradient id="g1" gradientUnits="userSpaceOnUse" r="500"><stop offset=".25" stopColor="#8a5510" /><stop offset=".6" stopColor="#f2c564" /><stop offset=".86" stopColor="#a56a18" /><stop offset=".93" stopColor="#ffdf94" /><stop offset="1" stopColor="#c98a2a" /></radialGradient>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe3a0" /><stop offset=".5" stopColor="#c4862a" /><stop offset="1" stopColor="#6e430d" /></linearGradient>
      </defs>
      {Array.from({ length: teeth }, (_, i) => { const a = i * ts; return <path key={i} className={i % 3 === 0 ? 'tooth hot' : 'tooth'} d={`M${P(432, a - ts * .5)}Q${P(478, a - ts * .2)} ${P(494, a + ts * .42)}Q${P(462, a + ts * .3)} ${P(432, a + ts * .5)}Z`} /> })}
      <circle r="440" className="gold" /><circle r="418" className="lapis" />
      {Array.from({ length: n * 6 }, (_, i) => <circle key={i} cx={Math.cos(i * step / 6 * Math.PI / 180) * 402} cy={Math.sin(i * step / 6 * Math.PI / 180) * 402} r={i % 2 ? 4 : 7} className="bead" />)}
      <circle r="386" className="gold" /><circle r="374" className="night" />
      {Array.from({ length: n * 2 }, (_, i) => { const a = i * step / 2 + step / 2, big = i % 2 === 1; return big
        ? <path key={i} className="spoke" d={`M${P(130, a - 7)}Q${P(255, a - 7)} ${P(380, a)}Q${P(255, a + 7)} ${P(130, a + 7)}Z`} />
        : <path key={i} className="ray" d={`M${P(130, a - 3)}L${P(376, a)}L${P(130, a + 3)}Z`} /> })}
      {[0, .5].map(o => Array.from({ length: n }, (_, i) => { const a = (i + o) * step, r = o ? 200 : 214; return <path key={o + '-' + i} className={o ? 'petal in' : 'petal'} d={`M${P(120, a - step * .42)}Q${P(r - 26, a - step * .46)} ${P(r, a)}Q${P(r - 26, a + step * .46)} ${P(120, a + step * .42)}Z`} /> }))}
    </svg>)
})
