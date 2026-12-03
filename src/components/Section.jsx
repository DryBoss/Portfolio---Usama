// Shared layout: three isotherms above the section, a small numbered label, a big serif title with a
// line beside it, then the content.

// *word* in a title becomes <em>word</em>
export function Rich({ text }) {
  return text.split(/\*(.+?)\*/g).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

// Three wavy lines, coldest on top, drifting slowly. They ripple harder when you scroll fast (usePageMotion).
export function Isotherm() {
  return <div className="iso" aria-hidden="true"><i /><i /><i /></div>
}

export default function Section({ id, num, kicker, title, lead, className = '', children }) {
  return (
    <section id={id} className={className || undefined}>
      <Isotherm />
      <div className="wrap sec">
        <header className="sh" data-reveal>
          <p className="kicker"><span>§{num}</span>{kicker}</p>
          <h2><Rich text={title} /></h2>
          {lead && <p className="sh-lead">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
