// The five target faces: black enamel and gold, like an engraved shield. The middle shows what the page is.
import * as THREE from 'three'
import type { Page } from './layout'
export const ACCENT: Record<Page, string> = { home: '#ffb02e', about: '#35c78b', projects: '#4f8dff', skills: '#ff4b3e', contact: '#3cc9d6' }
export const TRAIL: Record<Page, THREE.Color[]> = Object.fromEntries(Object.entries(ACCENT).map(([k, c]) => [k, ['#ffffff', '#9fd0ff', '#ffd98a', c].map(x => new THREE.Color(x))])) as Record<Page, THREE.Color[]>
const G = '#e9b850', G2 = '#9a6a1c', K = '#050403'
export function paintTarget(p: Page) {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S
  const g = cv.getContext('2d')!; g.translate(S / 2, S / 2); g.lineJoin = g.lineCap = 'round'; const A = ACCENT[p]
  const ring = (r: number, w: number, c: string) => { g.beginPath(); g.arc(0, 0, r, 0, 7); g.lineWidth = w; g.strokeStyle = c; g.stroke() }, disc = (r: number, c: string) => { g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = c; g.fill() }
  disc(256, K); ring(240, 20, G); ring(226, 4, K); disc(206, '#120c06'); ring(206, 3, G2)
  for (let i = 0; i < 32; i++) { g.save(); g.rotate(i / 32 * 6.2832); g.beginPath(); g.moveTo(-14, -172); g.quadraticCurveTo(0, -222, 14, -172); g.fillStyle = i % 2 ? G : G2; g.fill(); g.restore() }
  ring(166, 13, A); ring(154, 3, K); disc(150, K); ring(144, 4, G); ring(118, 9, G); disc(113, '#0b0704')
  g.strokeStyle = g.fillStyle = '#ffe2a0'; g.lineWidth = 8; g.shadowColor = A; g.shadowBlur = 26
  if (p === 'home') { for (let i = 0; i < 16; i++) { g.save(); g.rotate(i / 16 * 6.2832); g.beginPath(); g.moveTo(-9, -52); g.lineTo(0, i % 2 ? -74 : -96); g.lineTo(9, -52); g.fill(); g.restore() } disc(40, '#ffe2a0') }
  else if (p === 'about') { g.beginPath(); g.moveTo(-92, 6); g.quadraticCurveTo(0, -78, 94, -8); g.quadraticCurveTo(0, 70, -92, 6); g.closePath(); g.stroke(); disc(30, '#ffe2a0'); g.shadowBlur = 0; disc(14, K) }
  else if (p === 'projects') { for (let i = 0; i < 12; i++) { g.save(); g.rotate(i / 12 * 6.2832); g.beginPath(); g.moveTo(0, -18); g.lineTo(0, -66); g.stroke(); g.beginPath(); g.moveTo(-15, -72); g.lineTo(9, -100); g.lineTo(15, -72); g.fill(); g.restore() } ring(68, 9, '#ffe2a0'); disc(18, '#ffe2a0') }
  else if (p === 'skills') { for (const r of [-.72, 0, .72]) { g.save(); g.rotate(r); g.beginPath(); g.moveTo(0, 86); g.lineTo(0, -60); g.stroke(); g.beginPath(); g.moveTo(-17, -54); g.lineTo(0, -98); g.lineTo(17, -54); g.fill(); for (const y of [86, 68]) { g.beginPath(); g.moveTo(-14, y + 10); g.lineTo(0, y - 6); g.lineTo(14, y + 10); g.stroke() } g.restore() } }
  else { g.save(); g.rotate(-.5); g.beginPath(); g.moveTo(0, -94); g.bezierCurveTo(26, -76, 64, -48, 60, -6); g.bezierCurveTo(56, 40, 22, 56, 8, 100); g.bezierCurveTo(-14, 74, -60, 38, -56, -8); g.bezierCurveTo(-52, -46, -24, -74, 0, -94); g.stroke(); g.beginPath(); g.moveTo(-26, -60); g.quadraticCurveTo(6, -42, 36, -58); g.moveTo(-48, -32); g.quadraticCurveTo(4, -4, 54, -32); g.moveTo(8, 92); g.bezierCurveTo(-6, 48, 4, 12, 44, -4); g.stroke(); g.restore() }
  return cv
}
