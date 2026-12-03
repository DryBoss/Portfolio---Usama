import { useEffect, useState } from 'react'
import { filters, papers } from '../data.js'
import Section from './Section.jsx'

const KIND = { journal: 'Journal', conf: 'Conference', prep: 'In preparation' }

export default function Papers() {
  const [filter, setFilter] = useState('all')
  const shown = papers.filter((p) => filter === 'all' || p.kind === filter)

  useEffect(() => {
    const open = () => document.querySelectorAll('#list details').forEach((d) => (d.open = true))
    addEventListener('beforeprint', open)
    return () => removeEventListener('beforeprint', open)
  }, [])

  return (
    <Section id="papers" num="02" title="Papers" eq="Ha = B₀L√(σ/μ)" lead="Journal papers, conference talks and work in progress. Tap a paper for the summary and links.">
      <div className="pubs" role="group" aria-label="Filter publications">
        {filters.filter(([key]) => key === 'all' || papers.some((p) => p.kind === key)).map(([key, label]) => (
          <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>
        ))}
      </div>
      <p id="count" aria-live="polite">Showing {shown.length} {shown.length === 1 ? 'paper' : 'papers'}</p>
      <div id="list">
        {shown.map((p) => (
          <details key={p.title}>
            <summary>
              <span className="yr">{p.year}</span>
              <span>
                <span className={'badge ' + p.kind}>{KIND[p.kind]}</span>
                <span className="t">{p.title}</span>
                <span className="m">{p.meta}</span>
              </span>
            </summary>
            <p>{p.text}</p>
            {p.links?.length > 0 && (
              <div className="plinks">
                {p.links.map(([label, href]) => <a key={label} className="pl" href={href}>{label}</a>)}
              </div>
            )}
          </details>
        ))}
      </div>
    </Section>
  )
}
