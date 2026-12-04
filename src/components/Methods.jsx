import { nomenclature, papers, sections } from '../data.js'
import { href } from '../site.js'
import Section, { Rich } from './Section.jsx'

// The governing equations (numbered, as in a paper), the dimensionless numbers, and how the published
// simulations were checked (Table 1, built from the papers' data; each study links to its paper).
export default function Methods({ num, as }) {
  const checked = papers.map((p, i) => ({ ...p, n: i + 1 })).filter((p) => p.grid || p.validation)
  return (
    <Section id="methods" num={num} as={as} {...sections.methods}>
      <div className="meth">
        <div className="eqs" data-reveal>
          <h3 className="lbl">Governing equations</h3>
          <div className="eq"><span>∇ · <b>u</b> = 0</span><span className="eq-n">(1)</span></div>
          <div className="eq">
            <span>
              <span className="nb">∂<b>u</b>/∂<i>t</i> + (<b>u</b> · ∇)<b>u</b></span>{' '}
              <span className="nb">= −∇<i>p</i> + <i>Pr</i> ∇²<b>u</b></span>{' '}
              <span className="nb">+ <i>Ra</i> <i>Pr</i> <i>T</i> <b>ĵ</b> − <i>Ha</i>² <i>Pr</i> <i>v</i> <b>ĵ</b></span>
            </span>
            <span className="eq-n">(2)</span>
          </div>
          <div className="eq"><span>∂<i>T</i>/∂<i>t</i> + <b>u</b> · ∇<i>T</i> = ∇²<i>T</i></span><span className="eq-n">(3)</span></div>
          <p className="eq-note">
            The dimensionless Boussinesq equations for a fluid heated from below in a horizontal magnetic field:
            {' '}<b>u</b> = (<i>u</i>, <i>v</i>) is the velocity, <i>p</i> the pressure and <i>T</i> the temperature.
            Figures 1 and 2 solve them on a coarse grid in your browser, about thirty times a second;
            Fig. 1 also loses heat slowly to its surroundings.
          </p>
        </div>
        <div className="nom" data-reveal>
          <h3 className="lbl">Nomenclature</h3>
          <dl>
            {nomenclature.map(([sym, label, what]) => (
              <div key={sym}><dt>{sym}</dt><dd><b>{label}</b>{what}</dd></div>
            ))}
          </dl>
        </div>
      </div>
      {checked.length > 0 && (
        <div className="vv" data-reveal>
          <h3 className="lbl">Table 1 · Grid independence and validation of the published simulations</h3>
          <table>
            <thead>
              <tr><th scope="col">Study</th><th scope="col">Grid study</th><th scope="col">Validated against</th></tr>
            </thead>
            <tbody>
              {checked.map((p) => (
                <tr key={p.id}>
                  <th scope="row"><a href={href('publications', `p-${p.id}`)}>{p.short}<span>[{p.n}]</span></a></th>
                  <td data-l="Grid study"><Rich text={p.grid || '–'} /></td>
                  <td data-l="Validated against"><Rich text={p.validation || '–'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Section>
  )
}
