import { useEffect, useRef, useState } from 'react'
import { me, papers, sections, talks } from '../data.js'
import Section, { Rich } from './Section.jsx'
import { asset } from '../site.js'
import Authors from './Authors.jsx'
import { Icon } from './Icon.jsx'

const KIND = { journal: 'Journal', conf: 'Conference' }

// The papers as a numbered reference list, then the talks. Each paper opens to show its methods, key results
// and the figures reproduced from it; a figure opens full size in a viewer.
export default function Papers({ num, as }) {
  const [zoom, setZoom] = useState(null)
  return (
    <Section id="papers" num={num} as={as} {...sections.papers}>
      <h3 className="grp">Published<span>{papers.length}</span></h3>
      <ol className="refs">
        {papers.map((p, i) => <Paper key={p.id} p={p} n={i + 1} onZoom={setZoom} />)}
      </ol>

      <h3 className="grp" id="talks">Talks<span>{talks.length}</span></h3>
      <ol className="refs talks">
        {talks.map((t, i) => (
          <li key={t.title} className="ref" data-reveal>
            <span className="ref-n">[{papers.length + i + 1}]</span>
            <div className="ref-b">
              <h4 className="ref-t">{t.title}</h4>
              <p className="ref-a"><Authors list={t.authors} /></p>
              <p className="ref-v">{t.event} · {t.date}</p>
            </div>
            <p className="ref-y">{t.year}<small>Talk</small></p>
          </li>
        ))}
      </ol>
      <Viewer item={zoom} onClose={() => setZoom(null)} />
    </Section>
  )
}

function Paper({ p, n, onZoom }) {
  const tags = [...(p.authors[0] === me ? ['First author'] : []), ...p.metrics]
  return (
    <li id={`p-${p.id}`} className="ref" data-reveal>
      <span className="ref-n">[{n}]</span>
      <div className="ref-b">
        <h4 className="ref-t"><Rich text={p.title} /></h4>
        <p className="ref-a"><Authors list={p.authors} /></p>
        <p className="ref-v"><i>{p.venue}</i>, {p.where}</p>
        <p className="ref-s"><Rich text={p.summary} /></p>
        <div className="plinks">
          {p.doi && (
            <a className="pl" href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener">
              DOI {p.doi}<Icon name="ext" />
            </a>
          )}
          {tags.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
        <details className="more">
          <summary>
            <Icon name="plus" />
            Methods and results{p.figures.length > 0 && <>, {p.figures.length} figures</>}
          </summary>
          <div className="more-b">
            <dl className="more-g">
              {Object.entries(p.details).map(([k, items]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  {items.map((x) => <dd key={x}><Rich text={x} /></dd>)}
                </div>
              ))}
            </dl>
            {p.figures.length > 0 && (
              <div className="figs">
                {p.figures.map((f, i) => (
                  <figure key={f.src}>
                    <button type="button" className="fig-t" onClick={() => onZoom({ ...f, n: i + 1, paper: n })}
                      aria-label={`Enlarge figure ${i + 1}: ${f.cap}`}>
                      <img src={asset(f.src)} width={f.w} height={f.h} alt="" loading="lazy" decoding="async" />
                    </button>
                    <figcaption><b>{n}.{i + 1}</b><span><Rich text={f.cap} /></span></figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </details>
      </div>
      <p className="ref-y">{p.year}<small>{KIND[p.kind]}</small></p>
    </li>
  )
}

// A figure at full size in a modal dialog: Escape, the close button or a click outside the picture closes it.
function Viewer({ item, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
  }, [item])
  return (
    <dialog ref={ref} className="viewer" aria-label="Figure" onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose() }}>
      {item && (
        // up to 1.5 × the picture's own width, so small figures are not blown up into a blur
        <figure style={{ width: `min(${Math.round(item.w * 1.5) + 36}px, calc(100vw - 32px))` }}>
          <img src={asset(item.src)} width={item.w} height={item.h} alt={item.cap} />
          <figcaption><b>{item.paper}.{item.n}</b><span><Rich text={item.cap} /></span></figcaption>
        </figure>
      )}
      <button type="button" className="viewer-x" onClick={onClose} aria-label="Close"><Icon name="x" /></button>
    </dialog>
  )
}
