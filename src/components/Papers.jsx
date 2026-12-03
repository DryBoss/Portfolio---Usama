import { useState } from 'react'
import { filters, papers, sections } from '../data.js'
import Section from './Section.jsx'

const KIND = { journal: 'Journal', conf: 'Conference', prep: 'In preparation' }

// The papers as a numbered reference list. The filters appear once there is more than one kind of paper.
export default function Papers() {
  const [filter, setFilter] = useState('all')
  const kinds = filters.filter(([key]) => key === 'all' || papers.some((p) => p.kind === key))
  const shown = papers.map((p, i) => ({ ...p, i })).filter((p) => filter === 'all' || p.kind === filter)

  return (
    <Section id="papers" num={2} {...sections.papers}>
      {kinds.length > 2 && (
        <div className="pubs" role="group" aria-label="Filter papers">
          {kinds.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </div>
      )}
      <ol className="refs" data-reveal>
        {shown.map((p) => {
          const [authors, ...venue] = p.meta.split(' · ')
          return (
            <li key={p.title} id={`paper-${p.i + 1}`} className="ref">
              <span className="ref-n">[{p.i + 1}]</span>
              <div className="ref-b">
                <h3 className="ref-t">{p.title}</h3>
                <p className="ref-a">{authors}{venue.length > 0 && <> · <i>{venue.join(' · ')}</i></>}</p>
                <p className="ref-s">{p.text}</p>
                {p.links?.length > 0 && (
                  <div className="plinks">
                    {p.links.map(([label, href]) => <a key={label} className="pl" href={href}>{label}</a>)}
                  </div>
                )}
              </div>
              <p className="ref-y">{p.year}<small>{KIND[p.kind]}</small></p>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
