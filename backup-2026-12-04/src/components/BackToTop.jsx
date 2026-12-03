import { useEffect, useState } from 'react'
import { Icon } from './Icon.jsx'

// Floating shortcut that appears once you have scrolled a little (instant jump, no long smooth scroll).
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    let tick = false
    const onScroll = () => {
      if (tick) return
      tick = true
      requestAnimationFrame(() => { setShow(scrollY > 700); tick = false })
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button type="button" className={'btt' + (show ? ' show' : '')} aria-label="Back to top" aria-hidden={!show}
      tabIndex={show ? 0 : -1} onClick={() => scrollTo({ top: 0, behavior: 'auto' })}>
      <Icon name="up" />
    </button>
  )
}
