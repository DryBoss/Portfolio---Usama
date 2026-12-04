import { useEffect, useRef, useState } from 'react'
import { email, name, pages } from '../data.js'
import { href, page } from '../site.js'
import { setTheme, useTheme } from '../theme.js'
import { Icon } from './Icon.jsx'

// The pages, then Contact, which jumps to the contact section at the bottom of the current page
const items = [
  ...pages.map((p) => ({ key: p.id, label: p.label, href: href(p.id), current: p.id === page })),
  { key: 'contact', label: 'Contact', href: '#contact', jump: true },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const theme = useTheme()
  const night = theme === 'dark'
  const firstLink = useRef(null)
  const menuBtn = useRef(null)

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

  // coming back with the browser's Back button can restore the page with the menu still open
  useEffect(() => {
    const onShow = (e) => { if (e.persisted) setOpen(false) }
    addEventListener('pageshow', onShow)
    return () => removeEventListener('pageshow', onShow)
  }, [])

  useEffect(() => {
    if (open && innerWidth <= 700) firstLink.current?.focus({ preventScroll: true })
  }, [open])

  // From the phone menu: a jump on this page goes straight to the section behind the closing overlay;
  // a link to another page just closes the menu while that page loads.
  const go = (e, item) => {
    if (!open) return
    setOpen(false)
    if (!item.jump) return
    e.preventDefault()
    document.getElementById(item.href.slice(1))?.scrollIntoView({ behavior: 'instant' })
    history.replaceState(null, '', item.href)
  }

  return (
    <nav className={open ? 'open' : ''} aria-label="Main">
      <div className="wrap">
        <a className="brand" href={page === 'home' ? '#top' : href('home')}>
          <span className="logo" aria-hidden="true">{name[0]}</span><span className="brand-t">{name}</span>
        </a>
        <div id="links" className={open ? 'open' : ''}>
          {items.map((item, i) => (
            <a
              key={item.key}
              ref={i === 0 ? firstLink : null}
              href={item.href}
              className={item.current ? 'on' : ''}
              aria-current={item.current ? 'page' : undefined}
              style={{ '--i': i + 1 }}
              onClick={(e) => go(e, item)}
            >
              <i>{String(i + 1).padStart(2, '0')}</i>
              {item.label}
            </a>
          ))}
          <span className="mm">Applied mathematics · CFD · PhD Fall 2027<br />{email || 'Chattogram, Bangladesh'}</span>
        </div>
        <button type="button" className="tt" onClick={() => setTheme(night ? 'light' : 'dark')}
          aria-label={night ? 'Switch to day mode' : 'Switch to night mode'} title={night ? 'Day mode' : 'Night mode'}>
          <Icon name="moon" className="moon" />
          <Icon name="sun" className="sun" />
        </button>
        <button ref={menuBtn} className="mb" aria-expanded={open} aria-controls="links" onClick={() => setOpen((o) => !o)}>
          <Icon name="menu" className="m" />
          <Icon name="x" className="x" />
          Menu
        </button>
      </div>
    </nav>
  )
}
