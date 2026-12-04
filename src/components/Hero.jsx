import { useRef } from 'react'
import useHeroSim from '../hooks/useHeroSim.js'
import { hero, name } from '../data.js'
import { Icon } from './Icon.jsx'
import { Rich } from './Section.jsx'
import { href } from '../site.js'

// The title page: the name is a heat source, and the flow above it is a live simulation (Fig. 1).
export default function Hero() {
  const canvasRef = useRef(null), nameRef = useRef(null)
  useHeroSim(canvasRef, nameRef)

  const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches
  const [first, ...rest] = name.split(' ')

  return (
    <header className="hero">
      <div className="hero-top">
        <canvas className="hero-art" ref={canvasRef} aria-hidden="true" />
        <div className="wrap hero-name">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 ref={nameRef}>
            <span className="w">{first}</span> {rest.length > 0 && <em className="w">{rest.join(' ')}</em>}
          </h1>
        </div>
      </div>
      <div className="wrap hero-row">
        <div>
          <p className="lede">{hero.lead}</p>
          <p className="meta">{hero.meta}</p>
        </div>
        <div className="cta">
          <a className="btn p" href="#contact"><Icon name="mail" />Get in touch</a>
          <a className="btn s" href={href('publications')}>Read my papers<Icon name="arrow" /></a>
        </div>
      </div>
      <p className="wrap hero-cap">
        <b>Fig. 1</b>
        <span><Rich text={hero.caption} /> {touch ? hero.hint.touch : hero.hint.mouse}</span>
      </p>
    </header>
  )
}
