import { useRef } from 'react'
import useConvection from '../hooks/useConvection.js'
import { hero, name } from '../data.js'
import { Icon } from './Icon.jsx'

export default function Hero() {
  const heroRef = useRef(null), canvasRef = useRef(null)
  useConvection(heroRef, canvasRef)

  const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches
  const [first, ...rest] = name.split(' ')

  return (
    <header className="hero" ref={heroRef}>
      <canvas id="sim" ref={canvasRef} aria-hidden="true" />
      <div className="scrim" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="intro">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1><span>{first}</span> <span className="last">{rest.join(' ')}</span></h1>
          <p className="lede">{hero.lead}</p>
          <p className="meta">{hero.meta}</p>
          <a className="btn p" href="#contact"><Icon name="mail" />Get in touch</a>
          <a className="btn s" href="#papers">Read my papers<Icon name="down" /></a>
        </div>

        {/* the dimensionless Boussinesq equations the background is solving */}
        <div className="eqs">
          <span className="eqs-h">The equations behind the flow</span>
          <p>∇ · <b>u</b> = 0</p>
          <p>∂<b>u</b>/∂<i>t</i> + (<b>u</b> · ∇)<b>u</b> = −∇<i>p</i> + <i>Pr</i> ∇²<b>u</b> + <i>Ra Pr T</i> <b>ĵ</b></p>
          <p>∂<i>T</i>/∂<i>t</i> + <b>u</b> · ∇<i>T</i> = ∇²<i>T</i></p>
        </div>
      </div>
      <span className="hint">
        {touch ? 'Live simulation of heat rising from a warm floor.' : 'Live simulation of heat rising from a warm floor. Move your cursor to warm the fluid.'}
      </span>
    </header>
  )
}
