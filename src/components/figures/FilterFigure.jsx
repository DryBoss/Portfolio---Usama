import { useCallback, useRef } from 'react'
import useCanvasLoop from '../../hooks/useCanvasLoop.js'
import { createFilter } from '../../sim/porous.js'
import { createTrails, createBatch } from '../../sim/threads.js'
import { palette } from '../../sim/palette.js'
import { onTheme } from '../../theme.js'
import Figure from '../Figure.jsx'

// Fig. 3: particles carried through a porous filter by a Darcy flow (see sim/porous.js).
// A still layer holds the streamlines, the grains and the particles caught so far; the moving particles
// are drawn on a fading layer above it, so each leaves a short streak.

export default function FilterFigure({ n, caption }) {
  const canvasRef = useRef(null)

  const make = useCallback((cv, { still }) => {
    const ctx = cv.getContext('2d')
    const base = document.createElement('canvas'), bctx = base.getContext('2d')
    const trails = createTrails()
    const moving = createBatch(1200)
    let W = 0, H = 0, dpr = 1, f = null, lines = [], hatch = null
    let pal = palette() // day or night; swapped in place when the theme changes

    function resize(w, h, d) {
      W = w; H = h; dpr = d
      cv.width = base.width = Math.round(W * dpr); cv.height = base.height = Math.round(H * dpr)
      f = createFilter(W, H)
      lines = f.streamlines(Math.max(12, Math.round(H / 13)))
      trails.resize(W, H, dpr)
      hatch = makeHatch()
      // let the filter run for a while first, so it is never seen empty
      for (let k = 0; k < (still ? 900 : 260); k++) f.step(1)
      paintBase()
      if (still) drawStill()
    }

    function makeHatch() {
      const p = document.createElement('canvas'), s = Math.round(7 * dpr)
      p.width = p.height = s
      const c = p.getContext('2d')
      c.strokeStyle = `rgba(${pal.ink},.2)`; c.lineWidth = dpr
      c.beginPath(); c.moveTo(0, s); c.lineTo(s, 0); c.moveTo(-1, 1); c.lineTo(1, -1); c.moveTo(s - 1, s + 1); c.lineTo(s + 1, s - 1); c.stroke()
      const pat = bctx.createPattern(p, 'repeat')
      pat.setTransform?.(new DOMMatrix([1 / dpr, 0, 0, 1 / dpr, 0, 0]))
      return pat
    }

    const dot = (c, x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, 2 * Math.PI) }

    function paintBase() {
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      bctx.clearRect(0, 0, W, H)
      bctx.beginPath()
      for (const pts of lines) {
        bctx.moveTo(pts[0], pts[1])
        for (let k = 2; k < pts.length; k += 2) bctx.lineTo(pts[k], pts[k + 1])
      }
      bctx.strokeStyle = `rgba(${pal.ink},.12)`; bctx.lineWidth = 0.8; bctx.stroke()
      for (const g of f.grains) {
        bctx.beginPath(); bctx.arc(g.x, g.y, g.r, 0, 2 * Math.PI)
        bctx.fillStyle = pal.grain; bctx.fill()
        bctx.fillStyle = hatch; bctx.fill()
        bctx.strokeStyle = `rgba(${pal.ink},.6)`; bctx.lineWidth = 1; bctx.stroke()
      }
      bctx.beginPath()
      for (const D of f.deposits) dot(bctx, D.x, D.y, 1.7)
      bctx.fillStyle = pal.caught; bctx.fill()
    }

    function compose() {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, cv.width, cv.height)
      ctx.drawImage(base, 0, 0)
      ctx.drawImage(trails.canvas, 0, 0)
    }

    function drawStill() {
      const c = trails.ctx
      trails.clear()
      c.beginPath()
      for (const P of f.particles) dot(c, P.x, P.y, 1.3)
      c.fillStyle = `rgba(${pal.ink},.75)`; c.fill()
      compose()
    }

    function tick(now, dt) {
      if (!f) return false
      if (still) return false
      const { added, cleared } = f.step(Math.min(3, dt / 16.7))
      if (cleared) paintBase()
      else if (added.length) {
        bctx.beginPath()
        for (const D of added) dot(bctx, D.x, D.y, 1.7)
        bctx.fillStyle = pal.caught; bctx.fill()
      }
      trails.fade(0.22)
      for (const P of f.particles) moving.add(P.px, P.py, P.x, P.y)
      moving.stroke(trails.ctx, `rgba(${pal.ink},.78)`, 1.8)
      compose()
      return true
    }

    // a tap releases a small cloud of particles where it lands
    const onDown = (e) => {
      if (!f || still || f.particles.length > 900) return
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
      for (let k = 0; k < 36; k++) {
        const a = Math.random() * 2 * Math.PI, d = Math.random() * 12
        f.release(x + Math.cos(a) * d, y + Math.sin(a) * d)
      }
    }
    cv.addEventListener('pointerdown', onDown)

    // day ↔ night: repaint the grains and streamlines; moving particles change colour on their next step
    const offTheme = onTheme(() => {
      pal = palette()
      if (!f) return
      hatch = makeHatch()
      paintBase()
      if (still) drawStill(); else compose()
    })

    return { resize, tick, margin: '300px 0px', dispose: () => { cv.removeEventListener('pointerdown', onDown); offTheme() } }
  }, [])

  useCanvasLoop(canvasRef, make)

  return (
    <Figure n={n} live caption={caption}>
      <canvas ref={canvasRef} aria-hidden="true" className="tap" />
    </Figure>
  )
}
