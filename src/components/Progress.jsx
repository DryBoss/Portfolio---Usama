import { papers, progress, sections, stages } from '../data.js'
import Section, { Rich } from './Section.jsx'
import Authors from './Authors.jsx'

// Work in progress. A strip counts the work at each stage, hottest (published) to coolest (still being
// computed), then the items follow stage by stage.
export default function Progress({ num }) {
  const groups = stages.map(([key, label]) => [key, label, progress.filter((p) => p.stage === key)]).filter(([, , items]) => items.length)
  const strip = [['papers', 'Published', papers.length], ...groups.map(([key, label, items]) => [`stage-${key}`, label, items.length])]

  return (
    <Section id="progress" num={num} {...sections.progress}>
      <ol className="pipe" data-reveal style={{ '--n': strip.length }}>
        {strip.map(([href, label, count], i) => (
          <li key={href} style={{ '--t': strip.length > 1 ? 1 - i / (strip.length - 1) : 1 }}>
            <a href={`#${href}`}><b>{count}</b><span>{label}</span></a>
          </li>
        ))}
      </ol>

      {groups.map(([key, label, items]) => (
        <div key={key} id={`stage-${key}`} className="stage">
          <h3 className="grp">{label}<span>{items.length}</span></h3>
          <ul className="wip">
            {items.map((w) => (
              <li key={w.title} data-reveal>
                <p className="wip-s">{w.status}</p>
                <h4><Rich text={w.title} /></h4>
                <p className="ref-a"><Authors list={w.authors} />{w.venue && <> · <i>{w.venue}</i></>}</p>
                {w.focus && <p className="wip-f">{w.focus}</p>}
                {w.note && <p className="wip-n">{w.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  )
}
