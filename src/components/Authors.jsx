import { me } from '../data.js'

// An author list with Usama's own name in bold, as CVs set it
export default function Authors({ list }) {
  return list.map((a, i) => (
    <span key={a}>
      {i > 0 && ', '}
      {a === me ? <b className="me">{a}</b> : a}
    </span>
  ))
}
