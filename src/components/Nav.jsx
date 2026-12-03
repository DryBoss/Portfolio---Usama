import { useEffect, useRef, useState } from 'react'
import { links, email, name } from '../data.js'
import { Icon } from './Icon.jsx'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const firstLink = useRef(null)
  const menuBtn = useRef(null)

  // highlight the section currently in view
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    document.querySelectorAll('section[id]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Escape closes the menu; leaving phone width closes it too
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) { setOpen(false); menuBtn.current?.focus() }
    }
    const onResize = () => { if (innerWidth > 700) setOpen(false) }
    addEventListener('keydown', onKey)
    addEventListener('resize', onResize)
    return () => { removeEventListener('keydown', onKey); removeEventListener('resize', onResize) }
  }, [open])

  useEffect(() => {
    if (open && innerWidth <= 700) firstLink.current?.focus({ preventScroll: true })
  }, [open])

  // from the phone menu, jump straight to the section behind the closing overlay
  const go = (e, id) => {
    if (!open) return
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    history.replaceState(null, '', '#' + id)
  }

  return (
    <nav className={open ? 'open' : ''} aria-label="Main">
      <div className="wrap">
        <a className="brand" href="#top"><span className="logo" aria-hidden="true">{name[0]}</span><span className="brand-t">{name}</span></a>
        <button ref={menuBtn} className="mb" aria-expanded={open} aria-controls="links" onClick={() => setOpen((o) => !o)}>
          <Icon name="menu" className="m" />
          <Icon name="x" className="x" />
          Menu
        </button>
        <div id="links" className={open ? 'open' : ''}>
          {links.map(([id, label], i) => (
            <a
              key={id}
              ref={i === 0 ? firstLink : null}
              href={'#' + id}
              className={active === id ? 'on' : ''}
              aria-current={active === id ? 'true' : undefined}
              style={{ '--i': i + 1 }}
              onClick={(e) => go(e, id)}
            >
              <i>{String(i + 1).padStart(2, '0')}</i>
              {label}
            </a>
          ))}
          <span className="mm">Applied mathematics · CFD · PhD Fall 2027<br />{email || 'Chattogram, Bangladesh'}</span>
        </div>
      </div>
    </nav>
  )
}
