import { Rich } from './Section.jsx'

// A figure as a paper sets one: the picture in a frame with crop marks, then a numbered caption.
// `live` adds a small "computed live" tag; `controls` sit on the same line, under the frame.
export default function Figure({ n, live, caption, controls, className = '', children }) {
  return (
    <figure className={`fig ${className}`.trim()} data-reveal>
      <div className="fig-frame">{children}</div>
      {(live || controls) && (
        <div className="fig-bar">
          {live && <span className="fig-live">Computed live</span>}
          {controls}
        </div>
      )}
      <figcaption><b>Fig. {n}</b><span><Rich text={caption} /></span></figcaption>
    </figure>
  )
}
