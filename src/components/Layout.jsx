import { useEffect } from 'react'
import { Sprite } from './Icon.jsx'
import Nav from './Nav.jsx'
import Contact from './Contact.jsx'
import Footer from './Footer.jsx'
import BackToTop from './BackToTop.jsx'
import usePageMotion from '../hooks/usePageMotion.js'

// What every page shares: the menu, then the page's own content, then the contact section (the hot wall the
// page rises from) and the footer. `top` is set before <main> (the home page's title figure).
export default function Layout({ top, children }) {
  usePageMotion()

  // The page is drawn by script, so a link to an element on it (publications/#p-jest-2026) can arrive before
  // the element exists. Once it does, scroll to it.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Sprite />
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      {top}
      <main id="main">{children}</main>
      <Contact />
      <Footer />
      <BackToTop />
    </>
  )
}
