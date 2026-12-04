import { cards, figures, papers, sections } from '../data.js'
import { href } from '../site.js'
import Section, { Rich } from './Section.jsx'
import { Icon } from './Icon.jsx'
import CavityFigure from './figures/CavityFigure.jsx'
import FilterFigure from './figures/FilterFigure.jsx'
import TradeoffFigure from './figures/TradeoffFigure.jsx'

const FIGURES = { cavity: CavityFigure, filter: FilterFigure, tradeoff: TradeoffFigure }
const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi']

// Each theme: the work in words on one side, a figure on the other (the sides alternate).
// Key results come from the papers; each related paper links to its entry on the Publications page.
export default function Research({ num, as }) {
  let fig = 1 // Fig. 1 is the home page's title figure
  return (
    <Section id="research" num={num} as={as} {...sections.research}>
      <div className="themes">
        {cards.map((c, i) => {
          const Fig = FIGURES[c.figure]
          const related = c.related.map((id) => [id, papers.findIndex((p) => p.id === id)]).filter(([, k]) => k >= 0)
          return (
            <article key={c.id} id={c.id} className={'theme' + (i % 2 ? ' flip' : '')}>
              <div className="theme-text" data-reveal>
                <span className="theme-n">{ROMAN[i] || i + 1}.</span>
                <h3>{c.title}</h3>
                <p className="theme-short"><Rich text={c.short} /></p>
                <p><Rich text={c.detail} /></p>
                <h4>Key results</h4>
                <ol className="qs">{c.findings.map((q) => <li key={q}><Rich text={q} /></li>)}</ol>
                {c.next && <p className="next"><a href={href('publications', 'progress')}><Rich text={c.next} /></a></p>}
                {related.map(([id, k]) => (
                  <a key={id} className="rel" href={href('publications', `p-${id}`)}>
                    <span>Paper [{k + 1}]</span><b>{papers[k].venue.replace(/^Proceedings of ([^,]+),.*/, '$1 proceedings')} ({papers[k].year})<Icon name="arrow" /></b>
                  </a>
                ))}
              </div>
              {Fig && <Fig n={++fig} caption={figures[c.figure]} />}
            </article>
          )
        })}
      </div>
    </Section>
  )
}
