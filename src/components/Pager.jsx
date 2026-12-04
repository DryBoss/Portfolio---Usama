import { pages } from '../data.js'
import { href, page } from '../site.js'
import { Icon } from './Icon.jsx'

// At the end of a page: the page before and the page after, so the site can be read through in order.
export default function Pager() {
  const i = pages.findIndex((p) => p.id === page)
  const prev = i > 0 ? pages[i - 1] : { id: 'home', label: 'Home' }
  const next = pages[i + 1]
  return (
    <div className="wrap pager">
      <a className="pg" href={href(prev.id)} rel="prev">
        <span><Icon name="arrow" className="back" />Previous</span>
        <b>{prev.n && <i>§{prev.n}</i>}{prev.label}</b>
      </a>
      {next && (
        <a className="pg next" href={href(next.id)} rel="next">
          <span>Next<Icon name="arrow" /></span>
          <b><i>§{next.n}</i>{next.label}</b>
        </a>
      )}
    </div>
  )
}
