// Shared layout: a sticky title column on the left, the content on the right (stacks on phones).
export default function Section({ id, num, title, eq, lead, children }) {
  return (
    <section id={id}>
      <div className="wrap sec">
        <header className="sec-h">
          <span className="num">{num}</span>
          <h2>{title}</h2>
          {eq && <span className="eq" aria-hidden="true">{eq}</span>}
          {lead && <p className="lead">{lead}</p>}
        </header>
        <div className="sec-b">{children}</div>
      </div>
    </section>
  )
}
