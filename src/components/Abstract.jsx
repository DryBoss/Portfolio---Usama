import { abstract, portrait } from '../data.js'
import { Isotherm } from './Section.jsx'
import Portrait from './Portrait.jsx'

// The summary under the title, set like the abstract of a paper, with keywords and a history line.
// With a portrait set in data.js, the author's photo sits beside it.
export default function Abstract() {
  const last = abstract.history.length - 1
  return (
    <section id="abstract" className="abstract" aria-labelledby="abstract-h">
      <Isotherm />
      <div className="wrap">
        <div className={'abs' + (portrait.src ? ' with-photo' : '')} data-reveal>
          <Portrait />
          <div className="abs-b">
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
      </div>
    </section>
  )
}
