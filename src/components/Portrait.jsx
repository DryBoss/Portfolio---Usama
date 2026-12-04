import { useState } from 'react'
import { name, portrait } from '../data.js'
import { asset } from '../site.js'

// The author's photo, set like a journal's author photo. With `thermal` on, hovering (or tapping) shows the
// same photo in false colour: its brightness mapped onto the site's heat scale, night blue through teal and
// coral to white, the way a thermal camera draws heat. It is labelled as false colour, not a real thermal image.
export default function Portrait() {
  const [ir, setIr] = useState(false)
  if (!portrait.src) return null
  const src = asset(portrait.src)
  const pictures = (
    <>
      <img className="pt-v" src={src} alt={portrait.alt} decoding="async" />
      {portrait.thermal && <img className="pt-ir" src={src} alt="" aria-hidden="true" decoding="async" />}
      {portrait.thermal && <span className="pt-tag" aria-hidden="true"><i>Visible</i><i>False colour</i></span>}
    </>
  )
  return (
    <figure className={'portrait' + (ir ? ' ir' : '')}>
      {portrait.thermal ? (
        <button type="button" className="pt-frame" aria-pressed={ir} onClick={() => setIr((v) => !v)}
          title="Show in false colour">
          {pictures}
        </button>
      ) : <div className="pt-frame">{pictures}</div>}
      <figcaption><b>{name}</b>{portrait.caption}</figcaption>
      {portrait.thermal && (
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
          {/* brightness, then a colour table: night blue, teal, violet, coral, amber, white */}
          <filter id="thermal" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.04 0.06 0.45 0.85 0.98 1" />
              <feFuncG type="table" tableValues="0.10 0.49 0.20 0.28 0.65 0.95" />
              <feFuncB type="table" tableValues="0.14 0.59 0.45 0.18 0.30 0.85" />
            </feComponentTransfer>
          </filter>
        </svg>
      )}
    </figure>
  )
}
