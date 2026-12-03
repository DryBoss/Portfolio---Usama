import { linkedin, nomenclature, sections, tools } from '../data.js'
import Section from './Section.jsx'

// The governing equations (numbered, as in a paper), the dimensionless numbers, and the tools.
export default function Methods() {
  return (
    <Section id="methods" num={3} {...sections.methods}>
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
      <div className="tools" data-reveal>
        {Object.entries(tools).map(([group, items]) => (
          <div key={group}>
            <h3 className="lbl">{group}</h3>
            <ul>
              {items.map((t) => <li key={t}>{/on LinkedIn$/.test(t) ? <a href={linkedin}>{t}</a> : t}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
