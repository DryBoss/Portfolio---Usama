import { useEffect, useRef, useState } from 'react'
import { cv, email, facts, linkedin, phone, profiles, sections } from '../data.js'
import { asset } from '../site.js'
import { Icon } from './Icon.jsx'
import { Rich } from './Section.jsx'

// The last section sits on a hot corrugated wall, the boundary the whole page has been rising from.
export default function Contact() {
  const [state, setState] = useState('idle') // idle | copied | shown
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    let ok = true
    try { await navigator.clipboard.writeText(email) } catch { ok = false }
    setState(ok ? 'copied' : 'shown')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 1800)
  }
  const s = sections.contact

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <p className="kicker">{s.kicker}</p>
        <h2 data-reveal><Rich text={s.title} /></h2>
        {email
          ? <a className="big" href={`mailto:${email}`}>{email}<Icon name="arrow" /></a>
          : <a className="big" href={linkedin}>Message me on LinkedIn<Icon name="arrow" /></a>}
        <dl className="facts">
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="links">
          {email && (
            <button className={'chip' + (state !== 'idle' ? ' done' : '')} type="button" onClick={copy}>
              <Icon name={state === 'idle' ? 'copy' : 'check'} />
              <span>{state === 'idle' ? 'Copy email' : state === 'copied' ? 'Copied' : email}</span>
            </button>
          )}
          {cv && <a className="chip" href={asset(cv)} download><Icon name="file" />CV (PDF)</a>}
          {phone?.href && <a className="chip" href={phone.href}><Icon name="phone" />{phone.label}</a>}
        </div>
        <div className="links profiles">
          {profiles.filter((l) => l.href).map((l) => (
            <a className="chip" key={l.label} href={l.href} target="_blank" rel="noopener"><Icon name={l.icon} />{l.label}</a>
          ))}
        </div>
      </div>
      <div className="floor" aria-hidden="true">
        <span>hot wall · <i>T</i> = 1</span>
        <svg viewBox="0 0 1200 48" preserveAspectRatio="none">
          <path className="floor-fill" d="M0 24C100 6 200 6 300 24S500 42 600 24 800 6 900 24 1100 42 1200 24V48H0Z" />
          <path className="floor-line" d="M0 24C100 6 200 6 300 24S500 42 600 24 800 6 900 24 1100 42 1200 24" />
        </svg>
      </div>
    </section>
  )
}
