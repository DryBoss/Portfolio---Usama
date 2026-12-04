import { useEffect, useState } from 'react'

// Day and night. The theme is the data-theme attribute on <html>: 'light' or 'dark'.
// A small script in each page's <head> (added by vite.config.js) sets it before the first paint, from the
// visitor's last choice or, until they choose, from their system setting. Keep KEY in step with that script.
const KEY = 'theme'
const root = document.documentElement
const system = matchMedia('(prefers-color-scheme: dark)')
const META = { light: '#fcfbf8', dark: '#0c161d' } // the browser bar; same as --paper in styles.css

export const currentTheme = () => (root.dataset.theme === 'dark' ? 'dark' : 'light')

function apply(theme) {
  if (theme === currentTheme()) return
  // a short cross-fade of colours, only while switching (never on load)
  root.classList.add('theming')
  root.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META[theme])
  dispatchEvent(new Event('themechange'))
  clearTimeout(apply.t)
  apply.t = setTimeout(() => root.classList.remove('theming'), 500)
}

export function setTheme(theme) {
  try { localStorage.setItem(KEY, theme) } catch {}
  apply(theme)
}

// until the visitor picks one, follow the system as it changes (e.g. at sunset)
system.addEventListener('change', (e) => {
  let saved = null
  try { saved = localStorage.getItem(KEY) } catch {}
  if (!saved) apply(e.matches ? 'dark' : 'light')
})

// call fn whenever the theme changes; returns the unsubscribe function
export function onTheme(fn) {
  addEventListener('themechange', fn)
  return () => removeEventListener('themechange', fn)
}

export function useTheme() {
  const [theme, set] = useState(currentTheme)
  useEffect(() => onTheme(() => set(currentTheme())), [])
  return theme
}
