import mount from '../main.jsx'
import Hero from '../components/Hero.jsx'
import Abstract from '../components/Abstract.jsx'
import Contents from '../components/Contents.jsx'

// Home: the title page (the name is a heat source, Fig. 1), the abstract, and the contents.
mount(
  <>
    <Abstract />
    <Contents />
  </>,
  { top: <Hero /> }
)
