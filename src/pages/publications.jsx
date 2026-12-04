import mount from '../main.jsx'
import Papers from '../components/Papers.jsx'
import Progress from '../components/Progress.jsx'
import Pager from '../components/Pager.jsx'

// §2 Publications: the published papers and talks, then the work under review and in progress
mount(
  <>
    <Papers num={2} as="h1" />
    <Progress num="2.1" />
    <Pager />
  </>
)
