import mount from '../main.jsx'
import Research from '../components/Research.jsx'
import Pager from '../components/Pager.jsx'

// §1 Research: three themes, each with a figure (Figs. 2–4)
mount(
  <>
    <Research num={1} as="h1" />
    <Pager />
  </>
)
