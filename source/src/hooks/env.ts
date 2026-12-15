import { createContext, useContext } from 'react'
export type Theme = 'dark' | 'light'
export const ThemeCtx = createContext<{ theme: Theme; toggle: () => void }>({ theme: 'dark', toggle: () => {} })
export const useTheme = () => useContext(ThemeCtx)
let gl: boolean | null = null
export function hasWebGL() {
  if (gl !== null) return gl
  try { const c = document.createElement('canvas'); gl = !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { gl = false }
  return gl
}
export const isTouch = () => typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches
export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
// Shared pointer position (-1..1) for mouse-reactive 3D, updated once globally.
export const pointer = { x: 0, y: 0 }
if (typeof window !== 'undefined') addEventListener('pointermove', e => { pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = -(e.clientY / innerHeight * 2 - 1) }, { passive: true })
