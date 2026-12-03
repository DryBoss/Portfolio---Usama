import { tools, timeline } from '../data.js'
import { Icon } from './Icon.jsx'
import Section from './Section.jsx'

export function Methods() {
  return (
    <Section id="methods" num="03" title="Methods" eq="∂u/∂t + u·∇u" lead="The tools and physics behind my simulations.">
      <div className="meth">
        {Object.entries(tools).map(([group, items]) => (
          <div key={group}>
            <h3>{group}</h3>
            {items.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Background() {
  return (
    <Section id="background" num="04" title="Background" eq="ρc_p DT/Dt = k∇²T" lead="Education, recognition and service.">
      <div className="tl">
        {timeline.map(([when, what]) => (
          <div key={when}><b>{when}</b><span>{what}</span></div>
        ))}
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© 2026 Usama Ibn Aziz</span>
        <a className="top" href="#top"><Icon name="up" />Back to top</a>
      </div>
    </footer>
  )
}
