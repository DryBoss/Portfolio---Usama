import { linkedin, sections, tools } from '../data.js'
import Section from './Section.jsx'

// Software, programming, methods and certificates, in columns
export default function Skills({ num }) {
  return (
    <Section id="skills" num={num} {...sections.skills}>
      <div className="tools flush" data-reveal>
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
