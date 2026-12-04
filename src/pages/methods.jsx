import mount from '../main.jsx'
import Methods from '../components/Methods.jsx'
import Pager from '../components/Pager.jsx'

// §3 Methods: the governing equations, the dimensionless numbers, and Table 1
mount(
  <>
    <Methods num={3} as="h1" />
    <Pager />
  </>
)
