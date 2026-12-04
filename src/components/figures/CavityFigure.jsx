import { useCallback, useRef, useState } from 'react'
import useCanvasLoop from '../../hooks/useCanvasLoop.js'
import { createSim, COLD, HOT, FLUID } from '../../sim/convection.js'
import { buildDivergingLut, palette } from '../../sim/palette.js'
import { onTheme } from '../../theme.js'
import { createTrails, createBatch } from '../../sim/threads.js'
import Figure from '../Figure.jsx'

// Fig. 2: natural convection in a cavity with a heated corrugated floor and a cold lid, and a horizontal
// magnetic field that can be switched on. Tracers everywhere in the cavity leave threads, coral where the
// fluid is warmer than average and teal where it is cooler; the haze behind them is the temperature field.

const RA = 2e5
const HA_ON = 50
const GAIN = 0.45 // contrast of the temperature haze
const FADE = 0.08
const PREROLL = 150 // steps computed before the first frame, so the rolls are already turning

export default function CavityFigure({ n, caption }) {
  const canvasRef = useRef(null)
  const state = useRef({ on: false, api: null })
  const [on, setOn] = useState(false)

  const make = useCallback((cv, { still }) => {
    const ctx = cv.getContext('2d', { alpha: false })
    let pal = palette(), lut = buildDivergingLut(pal) // day or night; swapped in place when the theme changes
    const map = new Uint32Array(1024)
    ctx.fillStyle = pal.paper; ctx.fillRect(0, 0, cv.width, cv.height)
    const off = document.createElement('canvas'), octx = off.getContext('2d')
    const walls = document.createElement('canvas')
    const trails = createTrails()
    const batches = [0, 1, 2].map(() => createBatch(700)) // warm, cool, near the mean
    let W = 0, H = 0, dpr = 1, cell = 8, sim = null, img = null, buf = null, floorY = null
    let NP = 0, PX = null, PY = null, frame = 0, pre = 0, pending = 0

    function resize(w, h, d) {
      W = w; H = h; dpr = d
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr)
      cell = Math.max(5, Math.ceil(Math.sqrt((W * H) / 5200)))
      const gw = Math.ceil(W / cell) + 1, gh = Math.ceil(H / cell) + 1
      const waves = Math.max(2, Math.round(W / 240)), amp = Math.min(16, Math.max(8, H * 0.04))
      floorY = (px) => H - 8 - amp * (0.5 + 0.5 * Math.sin((2 * Math.PI * px * waves) / W - Math.PI / 2))
      const isFloor = (x, y) => (y + 0.5) * cell >= floorY((x + 0.5) * cell)
      sim = createSim(gw, gh, { kindAt: (x, y) => (y === 0 ? COLD : y === gh - 1 || isFloor(x, y) ? HOT : FLUID) })
      sim.params.ra = RA
      sim.params.ha = state.current.on ? HA_ON : 0
      // start from rest with thin warm and cool layers on the walls, nudged into four rolls
      const floorRow = new Int16Array(gw)
      for (let x = 0; x < gw; x++) { let y = 1; while (y < gh - 1 && !isFloor(x, y)) y++; floorRow[x] = y }
      const dd = Math.max(3, sim.depth * 0.06)
      sim.reset((x, y) => 0.5 + 0.5 * Math.exp(-(floorRow[x] - y) / dd) - 0.5 * Math.exp(-y / dd)
        + 0.12 * Math.sin((Math.PI * x * 4) / gw) * Math.sin((Math.PI * y) / gh) + (Math.random() - 0.5) * 0.06)
      off.width = gw; off.height = gh
      img = octx.createImageData(gw, gh); buf = new Uint32Array(img.data.buffer)
      paintWalls()
      trails.resize(W, H, dpr)
      NP = Math.round(Math.min(620, Math.max(160, (W * H) / 540)))
      PX = new Float32Array(NP); PY = new Float32Array(NP)
      for (let q = 0; q < NP; q++) spawn(q)
      frame = 0
      pre = still ? 0 : PREROLL
      pending = still ? 700 : 0
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = pal.paper; ctx.fillRect(0, 0, cv.width, cv.height)
    }

    function spawn(q) {
      for (let t = 0; t < 50; t++) {
        const x = Math.random() * W, y = Math.random() * H
        if (!sim.kind[((y / cell) | 0) * sim.w + ((x / cell) | 0)]) { PX[q] = x; PY[q] = y; return }
      }
      PX[q] = W / 2; PY[q] = H / 2
    }

    // the hot corrugated floor and the cold lid, drawn once per size
    function paintWalls() {
      walls.width = cv.width; walls.height = cv.height
      const c = walls.getContext('2d')
      c.clearRect(0, 0, walls.width, walls.height)
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      c.beginPath(); c.moveTo(0, H)
      for (let x = 0; x <= W + 4; x += 4) c.lineTo(x, floorY(x))
      c.lineTo(W, H); c.closePath()
      c.fillStyle = pal.floor; c.fill()
      c.beginPath()
      for (let x = 0; x <= W + 4; x += 4) x ? c.lineTo(x, floorY(x)) : c.moveTo(0, floorY(0))
      c.strokeStyle = pal.floorLine; c.lineWidth = 1.5; c.stroke()
      c.fillStyle = pal.lid; c.fillRect(0, 0, W, 2)
    }

    function moveTracers() {
      const { u, v, T, kind, w } = sim, m = sim.mean
      trails.fade(FADE)
      for (let q = 0; q < NP; q++) {
        const x = PX[q], y = PY[q], gx = x / cell - 0.5, gy = y / cell - 0.5
        const nx = x + sim.sample(u, gx, gy) * cell, ny = y + sim.sample(v, gx, gy) * cell
        const dT = sim.sample(T, gx, gy) - m
        batches[dT > 0.03 ? 0 : dT < -0.03 ? 1 : 2].add(x, y, nx, ny)
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || kind[((ny / cell) | 0) * w + ((nx / cell) | 0)] || Math.random() < 0.003) spawn(q)
        else { PX[q] = nx; PY[q] = ny }
      }
      for (let b = 0; b < 3; b++) batches[b].stroke(trails.ctx, `rgba(${pal.tracers[b]},${pal.tracerAlpha[b]})`, 1.1)
    }

    function draw() {
      const m = sim.mean
      for (let q = 0; q < 1024; q++) {
        let s = q / 1023 - m
        s = (s > 0 ? s / (1 - m) : s / m) * GAIN
        const a = Math.min(1, Math.abs(s)) ** 1.15
        map[q] = lut[Math.max(0, Math.min(511, Math.round(256 + Math.sign(s) * a * 255)))]
      }
      const T = sim.T
      for (let i = 0; i < buf.length; i++) { const t = T[i]; buf[i] = map[t <= 0 ? 0 : t >= 1 ? 1023 : (t * 1023) | 0] }
      octx.putImageData(img, 0, 0)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(off, 0, 0, off.width * cell, off.height * cell)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.drawImage(trails.canvas, 0, 0)
      ctx.drawImage(walls, 0, 0)
      const f = sim.params.ha / HA_ON
      if (f > 0.02) drawField(f)
    }

    // field lines of B, fading in with the field
    function drawField(f) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const gap = Math.max(28, H / 8), top = gap * 0.7, bottom = H - 34
      ctx.strokeStyle = ctx.fillStyle = `rgba(${pal.field},${(0.5 * f).toFixed(3)})`
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let y = top; y < bottom; y += gap) {
        ctx.moveTo(12, y); ctx.lineTo(W - 12, y)
        for (let x = W * 0.25; x < W - 20; x += W * 0.25) { ctx.moveTo(x - 6, y - 3.5); ctx.lineTo(x, y); ctx.lineTo(x - 6, y + 3.5) }
      }
      ctx.stroke()
      ctx.font = 'italic 400 20px "Instrument Serif", Georgia, serif'
      ctx.fillText('B', 24, top - 8)
    }

    function tick() {
      if (!sim) return false
      if (pre > 0) {
        for (let k = 0; k < 30 && pre > 0; k++, pre--) { sim.step(); moveTracers() }
        if (pre <= 0) draw()
        return true
      }
      const target = state.current.on ? HA_ON : 0
      if (still) {
        if (pending <= 0) return false
        sim.params.ha = target
        for (let k = Math.min(pending, 25); k > 0; k--, pending--) { sim.step(); moveTracers() }
        if (pending <= 0) draw()
        return pending > 0
      }
      if (frame++ % 2) return true
      sim.params.ha += (target - sim.params.ha) * 0.05
      if (Math.abs(target - sim.params.ha) < 0.05) sim.params.ha = target
      sim.step()
      moveTracers()
      draw()
      return true
    }

    // day ↔ night: repaint the walls; the threads already drawn fade out in their old colours.
    // A still frame (reduced motion) is computed again in the new colours.
    const offTheme = onTheme(() => {
      pal = palette(); lut = buildDivergingLut(pal)
      if (!sim) return
      paintWalls()
      if (still) { trails.clear(); pending = 500; api.wake?.() } else draw()
    })

    const api = { resize, tick, margin: '200px 0px', refresh() { if (still) pending = 500 }, dispose: offTheme }
    state.current.api = api
    return api
  }, [])

  useCanvasLoop(canvasRef, make)

  const toggle = () => {
    const next = !state.current.on
    state.current.on = next
    setOn(next)
    state.current.api?.refresh()
    state.current.api?.wake?.()
  }

  return (
    <Figure n={n} live caption={caption} controls={
      <button type="button" className="switch" aria-pressed={on} onClick={toggle}>
        <span className="sw" aria-hidden="true" />
        Magnetic field <b>{on ? 'on' : 'off'}</b>
      </button>
    }>
      <canvas ref={canvasRef} aria-hidden="true" />
    </Figure>
  )
}
