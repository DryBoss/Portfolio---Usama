import { useState } from 'react'
import { cards } from '../data.js'
import Section from './Section.jsx'

export default function Research() {
  const [open, setOpen] = useState(cards.map((_, i) => i === 0))
  const all = open.every(Boolean)
  const toggle = (i) => setOpen((o) => o.map((v, j) => (j === i ? !v : v)))

  return (
    <Section id="research" num="01" title="Research" eq="∇·u = 0" lead="Three connected questions about how heat and fluid move together.">
      <div className="acc-tools">
        <button className="tgl" type="button" onClick={() => setOpen(open.map(() => !all))}>
          {all ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <div className="acc">
        {cards.map((c, i) => (
          <div key={c.id} className={'row' + (open[i] ? ' open' : '')}>
            <h3>
              <button type="button" aria-expanded={open[i]} aria-controls={c.id} onClick={() => toggle(i)}>
                <span className="n">{c.n}</span>
                <span>{c.title}</span>
                <span className="pm" aria-hidden="true" />
              </button>
            </h3>
            <p className="short">{c.short}</p>
            <div className="cb" id={c.id}>
              <div>
                <p>{c.detail}</p>
                <ul>{c.questions.map((q) => <li key={q}>{q}</li>)}</ul>
                <span className="tag">{c.related}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
