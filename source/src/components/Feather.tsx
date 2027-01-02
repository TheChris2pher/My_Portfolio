import { useEffect, useRef } from 'react'

// Krishna's peacock feather and bamboo flute, painted barb by barb on a canvas. Drawn once, then left alone.
const rnd = (s: number) => () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
type P = [number, number]
let done: HTMLCanvasElement | null = null
/** Paints the picture once. Called early, while the visitor is still on another page, so About opens without a hitch. */
export function paintFeather() {
    if (done) return done
    const cv = done = document.createElement('canvas'), W = cv.width = 1000, H = cv.height = 1400, g = cv.getContext('2d')!, R = rnd(41); g.lineCap = 'round'; g.lineJoin = 'round'
    const A: P = [690, 1390], B: P = [605, 850], C: P = [470, 425], at = (t: number): P => [(1 - t) ** 2 * A[0] + 2 * t * (1 - t) * B[0] + t * t * C[0], (1 - t) ** 2 * A[1] + 2 * t * (1 - t) * B[1] + t * t * C[1]], dir = (t: number) => { const a = at(Math.max(0, t - .01)), b = at(Math.min(1, t + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]) }
    const mix = (a: number[], b: number[], t: number) => a.map((x, i) => x + (b[i] - x) * t), css = (c: number[], o = 1) => `rgba(${c.map(x => Math.round(x)).join(',')},${o})`
    const barb = (p: P, a: number, L: number, bend: number, w: number, c0: number[], c1: number[], o: number) => {
      const m: P = [p[0] + Math.cos(a) * L * .5, p[1] + Math.sin(a) * L * .5], e: P = [p[0] + Math.cos(a + bend) * L, p[1] + Math.sin(a + bend) * L], q = g.createLinearGradient(p[0], p[1], e[0], e[1]); q.addColorStop(0, css(c0, o)); q.addColorStop(.55, css(mix(c0, c1, .6), o)); q.addColorStop(1, css(c1, o * .15))
      g.strokeStyle = q; g.lineWidth = w; g.beginPath(); g.moveTo(...p); g.quadraticCurveTo(m[0], m[1], e[0], e[1]); g.stroke()
      // barbules: tiny side hairs that give the feather its softness
      if (L > 90) { g.lineWidth = .7; g.strokeStyle = css(mix(c0, c1, .5), o * .5); for (let k = .25; k < .95; k += .09) { const x = (1 - k) ** 2 * p[0] + 2 * k * (1 - k) * m[0] + k * k * e[0], y = (1 - k) ** 2 * p[1] + 2 * k * (1 - k) * m[1] + k * k * e[1]; for (const s of [-1, 1]) { const b = a + bend * k + s * .7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(b) * 7, y + Math.sin(b) * 7); g.stroke() } } }
    }
    const green = [24, 96, 62], teal = [18, 120, 112], bronze = [196, 138, 44], gold = [240, 196, 96], dark = [10, 44, 34]
    // loose barbs down the stem
    for (let i = 0; i < 150; i++) { const t = .2 + .62 * (i / 150), p = at(t), d = dir(t), L = 120 + 190 * t + R() * 60; for (const s of [-1, 1]) barb(p, d + s * (.72 - .2 * t + R() * .12), L * (.8 + R() * .3), s * -(.16 + R() * .2), 1.5, mix(dark, green, .5 + R() * .5), mix(bronze, gold, R() * .6), .75) }
    // the full vane round the eye
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 300; i++) { const t = .8 + .2 * (i / 300), p = at(t), d = dir(t), up = (t - .8) / .2, L = 270 - 40 * up + R() * 50; for (const s of [-1, 1]) barb(p, d + s * (.62 - .5 * up + R() * .1), L * (pass ? .78 : 1), s * -(.1 + R() * .12), pass ? 1.9 : 1.6, mix(green, teal, R() * .8), mix(bronze, gold, R()), pass ? .9 : .7) }
    // a soft fringe all the way round the eye, every hair sweeping up and outwards
    for (let pass = 0; pass < 3; pass++) for (let i = 0; i < 620; i++) { const u = R() * 6.2832, side = Math.cos(u), top = -Math.sin(u), a = u, L = (pass === 2 ? 150 : 215) + 70 * Math.max(0, top) + 45 * Math.abs(side) + R() * 60; barb([C[0] + Math.cos(a) * 46, C[1] + 6 + Math.sin(a) * 58], a, L, -side * (.34 - .22 * top) * (.7 + R() * .5), pass === 2 ? 2 : 1.5, mix(green, teal, R()), mix(mix(bronze, gold, R()), green, pass === 1 ? .35 : 0), pass === 2 ? .85 : .6) }
    // stem
    const stem = (w: number, c: string) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...A); g.quadraticCurveTo(B[0], B[1], C[0], C[1]); g.stroke() }; stem(8, '#3b2a14'); stem(5, '#b9975a'); stem(1.6, '#fff0cc')
    // the eye: each colour is a thicket of fine strokes, not a flat shape
    g.save(); g.translate(C[0] - 4, C[1] - 4); g.rotate(dir(1) + Math.PI / 2); g.scale(.8, .8)
    const zone = (rx: number, ry: number, dy: number, cols: number[][], n: number, heart = false, soft = false) => { const edge = (a: number) => { let k = 1; if (heart) { const d = Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))); k = 1 - .48 * Math.exp(-d * d * 9) } return [Math.cos(a) * rx * k, Math.sin(a) * ry * k + dy] as P }
      g.beginPath(); for (let i = 0; i <= 90; i++) g.lineTo(...edge(i / 90 * 6.2832)); if (!soft) { g.fillStyle = css(cols[0]); g.fill() }
      for (let i = 0; i < n; i++) { const a = R() * 6.2832, e = edge(a), k = Math.sqrt(R()), l = .1 + R() * .16, c = mix(cols[Math.floor(R() * cols.length)], cols[Math.floor(R() * cols.length)], R()); g.strokeStyle = css(c, .55); g.lineWidth = 1 + R() * 1.3; g.beginPath(); g.moveTo(e[0] * k, (e[1] - dy) * k + dy); g.lineTo(e[0] * Math.min(1.03, k + l), (e[1] - dy) * Math.min(1.03, k + l) + dy); g.stroke() } }
    zone(150, 186, 0, [[150, 112, 30], [206, 160, 60], [92, 120, 40], [238, 200, 110]], 3400, false, true); zone(126, 158, 4, [[34, 104, 50], [70, 150, 62], [20, 84, 60]], 2600, false, true); zone(108, 134, 9, [[168, 92, 30], [216, 138, 52], [120, 62, 22]], 3000, false, true)
    zone(76, 92, 20, [[14, 146, 170], [40, 196, 204], [10, 110, 150]], 1700); zone(48, 58, 31, [[20, 18, 78], [44, 34, 140], [12, 10, 50]], 1300, true)
    const ir = g.createLinearGradient(-120, -150, 120, 150); ir.addColorStop(0, 'rgba(255,240,170,.5)'); ir.addColorStop(.45, 'rgba(120,255,220,.14)'); ir.addColorStop(1, 'rgba(40,0,80,.6)'); g.globalCompositeOperation = 'overlay'; g.fillStyle = ir; g.beginPath(); g.ellipse(0, 0, 150, 186, 0, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'
    const sh = g.createRadialGradient(-50, -70, 8, -50, -70, 170); sh.addColorStop(0, 'rgba(255,250,220,.34)'); sh.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = sh; g.beginPath(); g.ellipse(0, 0, 146, 182, 0, 0, 7); g.fill(); g.restore()
    // the flute, lying across the stem
    g.save(); g.translate(590, 1040); g.rotate(-.34); g.scale(.86, .86); const L = 900, r = 27, q = g.createLinearGradient(0, -r, 0, r); [[0, '#3a1f0a'], [.16, '#a9712c'], [.34, '#f3cd86'], [.46, '#d9a351'], [.74, '#8c5820'], [1, '#2c1606']].forEach(([a, c]) => q.addColorStop(a as number, c as string))
    g.shadowColor = '#000'; g.shadowBlur = 34; g.shadowOffsetY = 20; g.fillStyle = q; g.beginPath(); g.roundRect(-L / 2, -r, L, r * 2, 9); g.fill(); g.shadowColor = 'transparent'
    g.save(); g.clip(); for (let i = 0; i < 260; i++) { const y = (R() * 2 - 1) * r, x = (R() - .5) * L; g.strokeStyle = R() > .5 ? 'rgba(70,35,8,.2)' : 'rgba(255,228,165,.16)'; g.lineWidth = .6 + R(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 60 + R() * 190, y + (R() - .5) * 2); g.stroke() } g.restore()
    for (const x of [-150, 205]) { const n = g.createLinearGradient(x - 9, 0, x + 9, 0); n.addColorStop(0, 'rgba(60,30,8,0)'); n.addColorStop(.45, 'rgba(50,24,6,.75)'); n.addColorStop(.6, 'rgba(255,226,160,.55)'); n.addColorStop(1, 'rgba(60,30,8,0)'); g.fillStyle = n; g.fillRect(x - 9, -r, 18, r * 2) }
    const hole = (x: number, a: number) => { const h = g.createRadialGradient(x, -3, 1, x, -5, a); h.addColorStop(0, '#000'); h.addColorStop(.75, '#150a03'); h.addColorStop(1, '#5a3410'); g.fillStyle = h; g.beginPath(); g.ellipse(x, -5, a, a * .82, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,226,160,.5)'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, -4, a, a * .82, 0, .3, 2.8); g.stroke() }; hole(-318, 12); for (let i = 0; i < 6; i++) hole(-70 + i * 52, 9.5)
    const gb = g.createLinearGradient(0, -r - 3, 0, r + 3); [[0, '#5a3506'], [.2, '#e9b850'], [.36, '#fff4cf'], [.5, '#e0a63a'], [.8, '#8a5510'], [1, '#3a2004']].forEach(([a, c]) => gb.addColorStop(a as number, c as string))
    for (const [x, w] of [[-450, 40], [-398, 12], [-250, 14], [256, 14], [398, 12], [412, 40]]) { g.fillStyle = gb; g.beginPath(); g.roundRect(x, -r - 3, w, r * 2 + 6, 3); g.fill(); g.fillStyle = 'rgba(60,30,4,.5)'; for (let y = -20; y < 24; y += 8) for (let k = 6; k < w - 3; k += 8) { g.beginPath(); g.arc(x + k, y, 1.5, 0, 7); g.fill() } }
    // red silk cord and tassel
    g.translate(428, r); g.rotate(.34); for (const s of [-1, 1]) { g.strokeStyle = '#7c1019'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -4); g.bezierCurveTo(s * 24, 30, s * 16, 60, s * 9, 96); g.stroke(); g.strokeStyle = '#d4323c'; g.lineWidth = 2.6; g.stroke(); for (let i = 0; i < 46; i++) { const x = s * 9 + (R() - .5) * 10; g.strokeStyle = ['#a5161f', '#d4323c', '#7c1019', '#ef6a5c'][i % 4]; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, 104); g.quadraticCurveTo(x + (R() - .5) * 10, 140, s * 12 + (R() - .5) * 34, 168 + R() * 16); g.stroke() } g.fillStyle = '#e9b850'; g.beginPath(); g.roundRect(s * 9 - 7, 94, 14, 15, 3); g.fill() }
    g.restore(); void W; void H
    return cv
}

export default function Feather() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => { ref.current!.getContext('2d')!.drawImage(paintFeather(), 0, 0) }, [])
  return <canvas ref={ref} width={1000} height={1400} role="img" aria-label="A peacock feather and a bamboo flute, the signs of Krishna" />
}
