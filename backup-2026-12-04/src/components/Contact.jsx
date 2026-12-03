import { useEffect, useRef, useState } from 'react'
import { email, linkedin, contactLinks, facts } from '../data.js'
import { Icon } from './Icon.jsx'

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

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <span className="num">05 · PhD applications 2027</span>
        <h2>Let’s talk about heat and flow.</h2>
        {email
          ? <a className="big" href={`mailto:${email}`}>{email}</a>
          : <a className="big" href={linkedin}>Message me on LinkedIn</a>}
        <dl className="facts">
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="links">
          {email && <button className={'chip' + (state !== 'idle' ? ' done' : '')} type="button" onClick={copy}>
            <Icon name={state === 'idle' ? 'copy' : 'check'} />
            <span>{state === 'idle' ? 'Copy email' : state === 'copied' ? 'Copied' : email}</span>
          </button>}
          {contactLinks.filter((l) => l.href).map((l) => (
            <a className="chip" key={l.label} href={l.href}><Icon name={l.icon} />{l.label}</a>
          ))}
        </div>
      </div>
    </section>
  )
}
