import { useEffect, useRef } from 'react'
import { sections, timeline } from '../data.js'
import Section from './Section.jsx'

// The timeline as a thermometer: as you read down it, the rail fills from cool teal to hot coral
// and each entry heats up as the fill passes it.
export default function Background() {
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
    <Section id="background" num={4} {...sections.background}>
      <ol className="th" ref={ref}>
        {timeline.map(([when, what]) => <li key={when}><b>{when}</b><p>{what}</p></li>)}
      </ol>
    </Section>
  )
}
