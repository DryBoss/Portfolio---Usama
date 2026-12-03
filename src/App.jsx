import { Sprite } from './components/Icon.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Abstract from './components/Abstract.jsx'
import Research from './components/Research.jsx'
import Papers from './components/Papers.jsx'
import Methods from './components/Methods.jsx'
import Background from './components/Background.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import usePageMotion from './hooks/usePageMotion.js'

// The page reads like a paper: a title page (Fig. 1), an abstract, numbered sections and references.
export default function App() {
  usePageMotion()
  return (
    <>
      <Sprite />
      <a className="skip" href="#abstract">Skip to content</a>
      <Nav />
      <Hero />
      <main>
        <Abstract />
        <Research />
        <Papers />
        <Methods />
        <Background />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
