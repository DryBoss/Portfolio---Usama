// Shared layout: three isotherms above the section, a small numbered label (§2, §2.1…), a big serif title with
// a line beside it, then the content.

// Unicode sub- and superscripts (Fe₃O₄, 10⁵, R²) become <sub>/<sup> with plain characters, so they are set in
// the page's own fonts (the self-hosted fonts are a Latin subset without those glyphs).
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₓ': 'x' }
const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '−' }
const SCRIPT = /([₀-₉ₓ]+|[⁰¹²³⁴-⁹⁻]+)/

function scripts(text, key) {
  if (!SCRIPT.test(text)) return text
  return text.split(SCRIPT).map((part, i) => {
    if (i % 2 === 0) return part
    const plain = [...part].map((c) => SUB[c] ?? SUP[c]).join('')
    return part[0] in SUB ? <sub key={`${key}.${i}`}>{plain}</sub> : <sup key={`${key}.${i}`}>{plain}</sup>
  })
}

// *word* becomes <em>word</em>; sub- and superscripts are typeset as above
export function Rich({ text }) {
  return text.split(/\*(.+?)\*/g).map((part, i) => (i % 2 ? <em key={i}>{scripts(part, i)}</em> : scripts(part, i)))
}

// Three wavy lines, coldest on top, drifting slowly. They ripple harder when you scroll fast (usePageMotion).
export function Isotherm() {
  return <div className="iso" aria-hidden="true"><i /><i /><i /></div>
}

// `as="h1"` for the first section of a page, whose title is the page's title; `action` sits under the lead.
export default function Section({ id, num, kicker, title, lead, as: Heading = 'h2', action, className = '', children }) {
  return (
    <section id={id} className={className || undefined}>
      <Isotherm />
      <div className="wrap sec">
        <header className="sh" data-reveal>
          <p className="kicker"><span>§{num}</span>{kicker}</p>
          <Heading><Rich text={title} /></Heading>
          {(lead || action) && <div className="sh-side">{lead && <p className="sh-lead">{lead}</p>}{action}</div>}
        </header>
        {children}
      </div>
    </section>
  )
}
