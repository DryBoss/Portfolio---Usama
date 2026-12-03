import { Sprite } from './components/Icon.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import { Methods, Background, Footer } from './components/Sections.jsx'
import Research from './components/Research.jsx'
import Papers from './components/Papers.jsx'
import Contact from './components/Contact.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <>
      <Sprite />
      <a className="skip" href="#research">Skip to content</a>
      <Nav />
      <Hero />
      <main>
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
