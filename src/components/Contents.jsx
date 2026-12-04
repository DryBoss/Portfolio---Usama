import { pages } from '../data.js'
import { href } from '../site.js'
import { Isotherm } from './Section.jsx'
import { Icon } from './Icon.jsx'

// The home page's contents list, set like a paper's: section number, title, a dotted leader to the right-hand
// note, and a line on what the page holds. Each row opens that page.
export default function Contents() {
  return (
    <section id="contents" className="contents" aria-labelledby="contents-h">
      <Isotherm />
      <div className="wrap">
        <div className="toc" data-reveal>
          <h2 id="contents-h">Contents</h2>
          <ol>
            {pages.map((p) => (
              <li key={p.id}>
                <a href={href(p.id)}>
                  <span className="toc-n">§{p.n}</span>
                  <span className="toc-l">
                    <span className="toc-t">{p.label}</span>
                    <i aria-hidden="true" />
                    <span className="toc-m">{p.meta}</span>
                    <Icon name="arrow" />
                  </span>
                  <span className="toc-b">{p.blurb}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
