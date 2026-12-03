import { footer, name } from '../data.js'
import { Icon } from './Icon.jsx'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {name}</span>
        <span className="fnote">{footer}</span>
        <a className="top" href="#top"><Icon name="up" />Back to top</a>
      </div>
    </footer>
  )
}
