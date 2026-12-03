import Figure from '../Figure.jsx'

// Fig. 4: a sketch, not data. Designs (dots) sit below a front (the curve): past it, no design gets more heat
// transfer for the same pressure loss. The knee of the curve is the open question. It draws itself when it
// scrolls into view. Coordinates are in a 640 × 360 box; the labels are HTML so they stay readable on phones.

const FRONT = 'M84 300C150 140 300 86 590 66'
const DOTS = [[110, 290], [148, 252], [186, 224], [262, 214], [296, 132], [330, 230], [372, 132], [436, 214], [446, 112], [506, 98], [520, 160], [562, 114]]
const KNEE = [216, 149]
const at = (x, y) => ({ left: `${(x / 640) * 100}%`, top: `${(y / 360) * 100}%` })

export default function TradeoffFigure({ n, caption }) {
  return (
    <Figure n={n} caption={caption} className="tradeoff">
      <svg viewBox="0 0 640 360" aria-hidden="true">
        <defs>
          <pattern id="to-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" className="to-hatch-line" />
          </pattern>
        </defs>
        <path className="to-beyond" d={`${FRONT}L590 34L84 34Z`} fill="url(#to-hatch)" />
        <path className="to-axis" d="M64 36V312H612" />
        <path className="to-axis" d="M58 46l6-10 6 10M602 306l10 6-10 6" />
        {DOTS.map(([x, y], i) => <circle key={i} className="to-dot" cx={x} cy={y} r="4.5" style={{ '--i': i }} />)}
        <path className="to-front" d={FRONT} pathLength="1" />
        <circle className="to-ring" cx={KNEE[0]} cy={KNEE[1]} r="15" />
        <circle className="to-knee" cx={KNEE[0]} cy={KNEE[1]} r="6" />
        <path className="to-lead" d="M226 158L262 182" />
      </svg>
      <span className="to-l to-ax" style={at(74, 22)}>Heat transfer ↑</span>
      <span className="to-l to-ax to-r" style={at(612, 326)}>Pressure loss →</span>
      <span className="to-l to-note" style={at(120, 300)}>base case</span>
      <span className="to-l to-q" style={at(266, 178)}>the best trade?</span>
      <span className="to-l to-note" style={at(98, 74)}>no design gets here</span>
    </Figure>
  )
}
