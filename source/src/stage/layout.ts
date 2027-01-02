// Where everything stands on the screen, in CSS pixels. The 3D stage and the HTML both read from here,
// so the painted targets and their real (clickable) buttons always line up.
export const PAGES = ['home', 'about', 'projects', 'skills', 'contact'] as const
export type Page = (typeof PAGES)[number]
export const LABEL: Record<Page, string> = { home: 'Home', about: 'About', projects: 'Projects', skills: 'Skills', contact: 'Contact' }

export type Layout = {
  mode: 'field' | 'rail' | 'dock'
  archer: { x: number; y: number; unit: number; show: boolean }
  targets: { x: number; y: number; r: number }[]
}

export function layoutFor(W: number, H: number, page: Page): Layout {
  const wide = W >= 820, n = PAGES.length
  if (page === 'home') {
    if (wide) {
      const r = Math.max(28, Math.min(54, H * .058)), top = H * .15, bot = H * .83, x = W - Math.max(206, W * .165)
      return { mode: 'field', archer: { x: W * .185, y: H * (W > H ? .955 : .9), unit: Math.min(H * .0375, W * .0255), show: true }, targets: PAGES.map((_, i) => ({ x, y: top + (bot - top) * i / (n - 1), r })) }
    }
    const r = Math.max(21, Math.min(30, H * .034)), top = H * .34, bot = H * .83
    return { mode: 'field', archer: { x: W * .27, y: H * .9, unit: Math.min(H * .0275, W * .047), show: true }, targets: PAGES.map((_, i) => ({ x: W - Math.max(128, W * .24), y: top + (bot - top) * i / (n - 1), r })) }
  }
  if (wide) {
    const gap = Math.min(92, (H - 60) / n), r = Math.min(23, gap * .27)
    return { mode: 'rail', archer: { x: 84, y: H - 12, unit: 9.4, show: W >= 1180 && H >= 560 }, targets: PAGES.map((_, i) => ({ x: W - 56, y: H / 2 + (i - (n - 1) / 2) * gap - 8, r })) }
  }
  return { mode: 'dock', archer: { x: -60, y: H - 40, unit: 6, show: false }, targets: PAGES.map((_, i) => ({ x: W * (i + .5) / n, y: H - 47, r: 17 })) }
}
