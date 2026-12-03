import { useEffect } from 'react'

// Page-wide motion:
// - elements marked data-reveal rise into place the first time they scroll into view
//   (index.html hides them before the first paint, so nothing flashes);
// - the isotherms between sections ripple harder the faster you scroll, then settle.
export default function usePageMotion() {
  useEffect(() => {
    const root = document.documentElement
    const all = () => document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) { root.classList.remove('rv'); return }
    root.classList.add('rv')
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }, { rootMargin: '0px 0px -8% 0px' })
    all().forEach((el) => io.observe(el))
    const showAll = () => all().forEach((el) => el.classList.add('in'))
    addEventListener('beforeprint', showAll)
    return () => { io.disconnect(); removeEventListener('beforeprint', showAll) }
  }, [])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const isos = [...document.querySelectorAll('.iso')]
    let last = scrollY, level = 0, raf = 0
    const tick = () => {
      const y = scrollY, d = Math.abs(y - last)
      last = y
      level += (Math.min(1, d / 60) - level) * 0.12
      const s = (1 + level * 1.3).toFixed(3)
      for (const el of isos) el.style.setProperty('--agit', s)
      raf = level > 0.004 || d > 0 ? requestAnimationFrame(tick) : 0
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    addEventListener('scroll', onScroll, { passive: true })
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])
}
