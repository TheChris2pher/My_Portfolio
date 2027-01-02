import { projects } from './data/site'
import { PAGES, type Page } from './stage/layout'

export type Route = { page: Page; project?: string }
const isProject = (id: string) => projects.some(p => p.id === id)
// Old addresses from the previous design still open the right page.
const OLD: Record<string, Page> = { work: 'projects', create: 'about', process: 'about', main: 'home' }

export function readRoute(): Route {
  const id = decodeURIComponent(location.hash.slice(1))
  if (isProject(id)) return { page: 'projects', project: id }
  if ((PAGES as readonly string[]).includes(id)) return { page: id as Page }
  if (OLD[id]) return { page: OLD[id] }
  return { page: /projects(\.html)?$/.test(location.pathname) ? 'projects' : 'home' }
}
// Projects keep their own address (projects.html#chess); the other pages live on index.html.
export const hrefOf = (r: Route) => r.page === 'projects' ? 'projects.html' + (r.project ? '#' + r.project : '') : 'index.html' + (r.page === 'home' ? '' : '#' + r.page)
export const same = (a: Route, b: Route) => a.page === b.page && a.project === b.project
export function pushRoute(r: Route) { try { if (!same(readRoute(), r)) history.pushState(null, '', hrefOf(r)) } catch { /* address bar is locked in some previews */ } }
