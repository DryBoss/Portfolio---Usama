import { useCallback } from 'react'
import useCanvasLoop from './useCanvasLoop.js'
import { createSim, COLD, FLUID } from '../sim/convection.js'
import { buildLut, palette } from '../sim/palette.js'
import { onTheme } from '../theme.js'
import { createTrails, createBatch } from '../sim/threads.js'

// Fig. 1: heat rises from the name.
// The letters of the <h1> are copied into the solver's grid as a heat source. Tracers released inside them
// ride the flow upwards and are drawn as fading threads (like smoke over a candle), over a faint haze of the
// temperature field. The canvas ends just below the name, so the flow never reaches the text underneath.
// The cursor warms and stirs the fluid and leaves a thread of its own; a click releases a puff of heat.

const RA = 1.5e5
const COOLING = 0.03 // heat slowly lost to the surroundings, so the cavity never fills up with warm fluid
const SOURCE = 0.25 // how fast the letters heat the fluid inside them
const WAVE = { amp: 0.45, period: 150, wavelength: 0.5 } // a slow wave of heating travels along the name
const HAZE = 0.5 // strength of the temperature haze behind the threads
const LIFE = 150 // steps a tracer lives
const FADE = 0.06 // share of the threads that fades each step
const BUCKETS = 4 // tracers are drawn in a few shades, one stroke each
const STILL_STEPS = 420
const MAX = 5000

export default function useHeroSim(canvasRef, nameRef) {
  const make = useCallback((cv, { still }) => {
    const ctx = cv.getContext('2d', { alpha: false })
    let pal = palette(), lut = buildLut(pal.heat, 1024) // day or night; swapped in place when the theme changes
    ctx.fillStyle = pal.paper; ctx.fillRect(0, 0, cv.width, cv.height)
    const off = document.createElement('canvas'), octx = off.getContext('2d')
    const trails = createTrails()
    const batches = Array.from({ length: BUCKETS }, () => createBatch(MAX))
    const coarse = matchMedia('(pointer: coarse)').matches
    const PX = new Float32Array(MAX), PY = new Float32Array(MAX), AGE = new Uint16Array(MAX)
    const ptr = { x: 0, y: 0, dx: 0, dy: 0, on: false }
    let n = 0, W = 0, H = 0, dpr = 1, cell = 12, sim = null, img = null, buf = null, src = new Int32Array(0)
    let frame = 0, every = 2, ema = 0, pending = 0, emit = 12, t0 = 0

    function resize(w, h, d) {
      W = w; H = h; dpr = d
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr)
      const small = W < 700 || coarse
      cell = Math.max(7, Math.round(Math.sqrt((W * H) / (small ? 5200 : 6400))))
      const gw = Math.ceil(W / cell) + 1, gh = Math.ceil(H / cell) + 1
      // Ra is measured on a fixed depth (in cells), so the plumes rise at the same pace on tall and short screens
      sim = createSim(gw, gh, { kindAt: (x, y) => (y === 0 ? COLD : FLUID), cooling: COOLING, depth: Math.min(gh - 2, 56) })
      sim.params.ra = RA
      sim.sourceWave = { amp: WAVE.amp, k: (2 * Math.PI) / (gw * WAVE.wavelength), omega: (2 * Math.PI) / WAVE.period }
      off.width = gw; off.height = gh
      img = octx.createImageData(gw, gh); buf = new Uint32Array(img.data.buffer)
      trails.resize(W, H, dpr)
      n = 0; frame = 0
      remask()
      pending = still ? STILL_STEPS : 0
      if (!t0) t0 = performance.now()
      draw()
    }

    function remask() {
      if (!sim || !nameRef.current) return
      src = sim.setSource(nameMask(nameRef.current, cv, sim.w, sim.h, cell))
      emit = Math.min(16, Math.max(4, Math.round(src.length / 40)))
    }

    function release(x, y) {
      if (n >= MAX) return
      PX[n] = x; PY[n] = y; AGE[n] = 0; n++
    }

    function emitFromName() {
      const w = sim.w
      for (let e = 0; e < emit && src.length; e++) {
        const i = src[(Math.random() * src.length) | 0]
        release(((i % w) + Math.random()) * cell, (((i / w) | 0) + Math.random()) * cell)
      }
    }

    function moveTracers() {
      const { u, v, kind, w } = sim
      trails.fade(FADE)
      for (let q = n - 1; q >= 0; q--) {
        const x = PX[q], y = PY[q], gx = x / cell - 0.5, gy = y / cell - 0.5
        const nx = x + sim.sample(u, gx, gy) * cell + (Math.random() - 0.5) * 0.3
        const ny = y + sim.sample(v, gx, gy) * cell + (Math.random() - 0.5) * 0.3
        const age = ++AGE[q]
        const a = Math.min(1, age / 20) * (1 - age / LIFE) // fade in, then out
        if (a > 0) batches[Math.min(BUCKETS - 1, (a * BUCKETS) | 0)].add(x, y, nx, ny)
        if (age >= LIFE || nx < 0 || ny < 0 || nx >= W || ny >= H || kind[((ny / cell) | 0) * w + ((nx / cell) | 0)]) {
          n--; PX[q] = PX[n]; PY[q] = PY[n]; AGE[q] = AGE[n] // swap with the last one, already moved this step
        } else { PX[q] = nx; PY[q] = ny }
      }
      for (let b = 0; b < BUCKETS; b++) batches[b].stroke(trails.ctx, `rgba(${pal.thread},${((pal.threadAlpha * (b + 0.5)) / BUCKETS).toFixed(3)})`, 0.8)
    }

    function draw() {
      const T = sim.T
      for (let i = 0; i < buf.length; i++) {
        const t = T[i] * HAZE
        buf[i] = lut[t <= 0 ? 0 : t >= 1 ? 1023 : (t * 1023) | 0]
      }
      octx.putImageData(img, 0, 0)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(off, 0, 0, off.width * cell, off.height * cell)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.drawImage(trails.canvas, 0, 0)
    }

    function applyPointer() {
      if (!ptr.on) return
      const gx = ptr.x / cell - 0.5, gy = ptr.y / cell - 0.5
      sim.warm(gx, gy, 2.2, 0.1)
      const fx = Math.max(-1, Math.min(1, (ptr.dx / cell) * 0.2)), fy = Math.max(-1, Math.min(1, (ptr.dy / cell) * 0.2))
      if (fx || fy) {
        sim.push(gx, gy, 3, fx, fy)
        for (let k = 0; k < 2; k++) release(ptr.x + (Math.random() - 0.5) * 8, ptr.y + (Math.random() - 0.5) * 8)
      }
      ptr.dx = ptr.dy = 0
    }

    function tick(now) {
      if (!sim) return false
      if (still) {
        if (pending <= 0) return false
        sim.sourceRate = SOURCE
        for (let k = Math.min(pending, 12); k > 0; k--, pending--) { sim.step(); emitFromName(); moveTracers() }
        if (pending <= 0) draw()
        return pending > 0
      }
      if (frame++ % every) return true
      const t = performance.now()
      // the letters warm up once the name has faded in
      sim.sourceRate = SOURCE * Math.min(1, Math.max(0, (now - t0 - 500) / 900))
      applyPointer()
      sim.step()
      emitFromName()
      moveTracers()
      draw()
      // slower devices: run the solver less often
      ema = ema * 0.95 + (performance.now() - t) * 0.05
      if (frame > 120 && frame % 60 === 0 && ema > 12 && every < 4) every++
      return true
    }

    const local = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      const [x, y] = local(e)
      if (ptr.on) { ptr.dx += x - ptr.x; ptr.dy += y - ptr.y }
      ptr.x = x; ptr.y = y; ptr.on = true
    }
    const onLeave = () => { ptr.on = false }
    const onDown = (e) => {
      if (!sim || still) return
      const [x, y] = local(e)
      sim.warm(x / cell - 0.5, y / cell - 0.5, 4.5, 0.85)
      for (let k = 0; k < 40; k++) {
        const a = Math.random() * 2 * Math.PI, r = Math.random() * cell * 2.5
        release(x + Math.cos(a) * r, y + Math.sin(a) * r)
      }
    }
    cv.addEventListener('pointermove', onMove)
    cv.addEventListener('pointerleave', onLeave)
    cv.addEventListener('pointerdown', onDown)

    // the name changes size when the web font arrives: move the heat source with it
    const nameRO = new ResizeObserver(() => {
      if (!sim) return
      remask()
      if (still) { pending = STILL_STEPS; n = 0; trails.clear(); sim.reset(); api.wake?.() }
    })
    if (nameRef.current) nameRO.observe(nameRef.current)

    // day ↔ night: new colours from the next frame on; threads already drawn fade out in their old colour.
    // A still frame (reduced motion) is computed again in the new colours.
    const offTheme = onTheme(() => {
      pal = palette(); lut = buildLut(pal.heat, 1024)
      if (!sim) return
      if (still) { pending = STILL_STEPS; n = 0; trails.clear(); sim.reset(); api.wake?.() } else draw()
    })

    const api = {
      resize, tick,
      dispose() {
        nameRO.disconnect()
        offTheme()
        cv.removeEventListener('pointermove', onMove)
        cv.removeEventListener('pointerleave', onLeave)
        cv.removeEventListener('pointerdown', onDown)
      },
    }
    return api
  }, [nameRef])

  useCanvasLoop(canvasRef, make)
}

// Draws the words of the name into a canvas the size of the solver's grid: each pixel's coverage is the
// share of that cell the letters cover, which becomes the strength of the heat source there.
function nameMask(el, cv, w, h, cell) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const g = c.getContext('2d', { willReadFrequently: true })
  const base = cv.getBoundingClientRect()
  g.setTransform(1 / cell, 0, 0, 1 / cell, 0, 0)
  g.fillStyle = '#000'
  for (const word of el.querySelectorAll('.w')) {
    const cs = getComputedStyle(word), r = word.getBoundingClientRect(), text = word.textContent
    g.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
    const m = g.measureText(text), size = parseFloat(cs.fontSize)
    const asc = m.fontBoundingBoxAscent ?? size * 0.8, desc = m.fontBoundingBoxDescent ?? size * 0.2
    g.save()
    // the baseline sits in the middle of the line box, offset by the font's ascent and descent
    g.translate(r.left - base.left, r.top - base.top + (r.height + asc - desc) / 2)
    if (m.width) g.scale(r.width / m.width, 1)
    g.fillText(text, 0, 0)
    g.restore()
  }
  const d = g.getImageData(0, 0, w, h).data, mask = new Float32Array(w * h)
  for (let i = 0; i < w * h; i++) mask[i] = d[i * 4 + 3] / 255
  return mask
}
