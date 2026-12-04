import mount from '../main.jsx'
import Background from '../components/Background.jsx'
import Skills from '../components/Skills.jsx'
import Pager from '../components/Pager.jsx'

// §4 CV: education and positions, honours, memberships and service, then skills
mount(
  <>
    <Background num={4} as="h1" />
    <Skills num="4.1" />
    <Pager />
  </>
)
