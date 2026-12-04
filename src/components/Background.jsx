import { useEffect, useRef } from 'react'
import { cv, honours, memberships, sections, service, timeline } from '../data.js'
import { asset } from '../site.js'
import Section from './Section.jsx'
import { Icon } from './Icon.jsx'

// The timeline as a thermometer: as you read down it, the rail fills from cool teal to hot coral
// and each entry heats up as the fill passes it.
export default function Background({ num, as }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect(), line = innerHeight * 0.62
      el.style.setProperty('--p', Math.max(0, Math.min(1, (line - r.top) / r.height)).toFixed(4))
      for (const li of el.children) li.classList.toggle('hot', li.getBoundingClientRect().top + 12 < line)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { addEventListener('scroll', onScroll, { passive: true }); update() }
      else removeEventListener('scroll', onScroll)
    }, { rootMargin: '200px 0px' })
    io.observe(el)
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <Section id="background" num={num} as={as} {...sections.background}
      action={cv && <a className="btn p" href={asset(cv)} download><Icon name="file" />Download CV (PDF)</a>}>
      <ol className="th" ref={ref}>
        {timeline.map((t) => (
          <li key={t.when + t.title}>
            <b>{t.when}</b>
            <div>
              <h3>{t.title}</h3>
              <p className="th-org">{t.org}</p>
              {t.note && <p className="th-note">{t.note}</p>}
              {t.points && <ul>{t.points.map((x) => <li key={x}>{x}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
      <div className="tools cols3" data-reveal>
        <div>
          <h3 className="lbl">Honours and awards</h3>
          <ul className="dated">{honours.map(([y, what]) => <li key={what}><b>{y}</b>{what}</li>)}</ul>
        </div>
        <div>
          <h3 className="lbl">Memberships</h3>
          <ul>{memberships.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
        <div>
          <h3 className="lbl">Service</h3>
          <ul>{service.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </div>
    </Section>
  )
}
