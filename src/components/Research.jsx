import { cards, figures, papers, sections } from '../data.js'
import Section from './Section.jsx'
import { Icon } from './Icon.jsx'
import CavityFigure from './figures/CavityFigure.jsx'
import FilterFigure from './figures/FilterFigure.jsx'
import TradeoffFigure from './figures/TradeoffFigure.jsx'

const FIGURES = { cavity: CavityFigure, filter: FilterFigure, tradeoff: TradeoffFigure }
const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi']

// 'Journal of Energy Storage (2026)' → the id of the paper in that journal, so the link can jump to it
function paperHref(related) {
  const journal = related.replace(/\s*\(.*\)\s*$/, '')
  const i = papers.findIndex((p) => p.meta.includes(journal))
  return i < 0 ? '#papers' : `#paper-${i + 1}`
}

// Each theme: the question in words on one side, a figure on the other (the sides alternate).
export default function Research() {
  let fig = 1 // Fig. 1 is the title
  return (
    <Section id="research" num={1} {...sections.research}>
      <div className="themes">
        {cards.map((c, i) => {
          const Fig = FIGURES[c.figure]
          return (
            <article key={c.id} id={c.id} className={'theme' + (i % 2 ? ' flip' : '')}>
              <div className="theme-text" data-reveal>
                <span className="theme-n">{ROMAN[i] || i + 1}.</span>
                <h3>{c.title}</h3>
                <p className="theme-short">{c.short}</p>
                <p>{c.detail}</p>
                <h4>Open questions</h4>
                <ol className="qs">{c.questions.map((q) => <li key={q}>{q}</li>)}</ol>
                <a className="rel" href={paperHref(c.related)}>
                  <span>Related paper</span><b>{c.related}<Icon name="arrow" /></b>
                </a>
              </div>
              {Fig && <Fig n={++fig} caption={figures[c.figure]} />}
            </article>
          )
        })}
      </div>
    </Section>
  )
}
