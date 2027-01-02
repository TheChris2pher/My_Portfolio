import type { ReactNode } from 'react'
import { useNav } from '../hooks/env'
import { hrefOf, type Route } from '../router'
// A normal link (works with right-click and new tab) that opens pages inside the site without a reload.
export default function Link({ to, className, children, label }: { to: Route; className?: string; children: ReactNode; label?: string }) {
  const { open } = useNav()
  return <a href={hrefOf(to)} className={className} aria-label={label} onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(to, { x: e.clientX || innerWidth / 2, y: e.clientY || innerHeight / 2 }) }}>{children}</a>
}
