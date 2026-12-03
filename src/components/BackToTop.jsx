import { useEffect, useState } from 'react'
import { Icon } from './Icon.jsx'

// Floating shortcut back to the top (an instant jump, no long smooth scroll). It appears only when you
// scroll back up after reading a while, so it never sits over the text you are reading, and it steps
// aside at the bottom, where the footer has its own link.
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    let tick = false, last = scrollY
    const onScroll = () => {
      if (tick) return
      tick = true
      requestAnimationFrame(() => {
        const y = scrollY, up = y < last - 2, down = y > last + 2
        const nearEnd = y + innerHeight > document.documentElement.scrollHeight - 160
        if (y < 700 || nearEnd || down) setShow(false)
        else if (up) setShow(true)
        last = y
        tick = false
      })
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
