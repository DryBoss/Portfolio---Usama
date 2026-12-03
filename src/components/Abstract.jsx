import { abstract } from '../data.js'
import { Isotherm } from './Section.jsx'

// The summary under the title, set like the abstract of a paper, with keywords and a history line.
export default function Abstract() {
  const last = abstract.history.length - 1
  return (
    <section id="abstract" className="abstract" aria-labelledby="abstract-h">
      <Isotherm />
      <div className="wrap">
        <div className="abs" data-reveal>
          <h2 id="abstract-h">Abstract</h2>
          <p className="abs-t">{abstract.text}</p>
          <p className="kw"><b>Keywords</b>{abstract.keywords.join(' · ')}</p>
          <dl className="hist">
            {abstract.history.map(([k, v], i) => (
              <div key={k}><dt>{k}</dt><dd>{i === last ? <a href="#contact">{v}</a> : v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
