import { useEffect } from 'react'
import { createSim } from '../sim/convection.js'
import { buildLut } from '../sim/palette.js'

// Hero background: a live natural-convection cell (heated wavy floor, cool lid) drawn in soft colours.
// The cursor gently warms the fluid; a click releases a warm plume.
// With reduced motion or data saver on, a single still frame is computed instead.

const LOG_RA = 6 // Rayleigh number 10^6
const GAIN = 1.2, GAMMA = 1.15 // contrast of the colour map
const STILL_STEPS = 900

export default function useConvection(heroRef, canvasRef) {
  useEffect(() => {
    const hero = heroRef.current, cv = canvasRef.current
    const ctx = cv.getContext('2d', { alpha: false })
    const lut = buildLut(), map = new Uint32Array(1024)
    const off = document.createElement('canvas'), octx = off.getContext('2d')
    const floorLayer = document.createElement('canvas')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData
    const coarse = matchMedia('(pointer: coarse)').matches

    let W = 0, H = 0, dpr = 1, cell = 8, sim = null, img = null, buf = null, floorY = null
    let raf = 0, last = 0, frame = 0, visible = true, pending = 0, ema = 0, stepEvery = 2, dead = false
    const ptr = { x: 0, y: 0, dx: 0, dy: 0, on: false }

    function build() {
      const r = cv.getBoundingClientRect()
      W = Math.round(r.width); H = Math.round(r.height)
      if (!W || !H) return
      const small = W < 700 || coarse
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr)

      cell = Math.max(7, Math.ceil(Math.sqrt((W * H) / (small ? 8000 : 15000))))
      const w = Math.ceil(W / cell) + 1, h = Math.ceil(H / cell) + 1
      const waves = Math.max(2, Math.round(W / (small ? 140 : 240)))
      const amp = small ? 12 : 18, base = 8
      floorY = (px) => H - base - amp * (0.5 + 0.5 * Math.sin((2 * Math.PI * px * waves) / W - Math.PI / 2))
      sim = createSim(w, h, (x, y) => (y + 0.5) * cell >= floorY((x + 0.5) * cell))
      sim.params.logRa = LOG_RA

      off.width = w; off.height = h
      img = octx.createImageData(w, h)
      buf = new Uint32Array(img.data.buffer)
      paintFloor()
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height)
      pending = still ? STILL_STEPS : 0
    }

    // the heated floor: a thin coral line over a pale fill, drawn once per size
    function paintFloor() {
      floorLayer.width = cv.width; floorLayer.height = cv.height
      const c = floorLayer.getContext('2d')
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      c.beginPath(); c.moveTo(0, H)
      for (let x = 0; x <= W + 4; x += 4) c.lineTo(x, floorY(x))
      c.lineTo(W, H); c.closePath()
      c.fillStyle = '#fdf0eb'; c.fill()
      c.beginPath()
      for (let x = 0; x <= W + 4; x += 4) x ? c.lineTo(x, floorY(x)) : c.moveTo(0, floorY(0))
      c.strokeStyle = '#e8735a'; c.lineWidth = 1.5; c.stroke()
    }

    function draw() {
      const { T } = sim, m = sim.mean
      for (let q = 0; q < 1024; q++) {
        let s = q / 1023 - m
        s = (s > 0 ? s / (1 - m) : s / m) * GAIN
        const a = Math.min(1, Math.abs(s)) ** GAMMA
        map[q] = lut[Math.max(0, Math.min(511, Math.round(256 + Math.sign(s) * a * 255)))]
      }
      for (let i = 0; i < buf.length; i++) {
        const t = T[i]
        buf[i] = map[t <= 0 ? 0 : t >= 1 ? 1023 : (t * 1023) | 0]
      }
      octx.putImageData(img, 0, 0)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(off, 0, 0, off.width * cell, off.height * cell)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.drawImage(floorLayer, 0, 0)
    }

    function applyPointer() {
      if (!ptr.on) return
      const gx = ptr.x / cell - 0.5, gy = ptr.y / cell - 0.5
      sim.warm(gx, gy, 2.8, 0.12)
      const fx = Math.max(-1, Math.min(1, (ptr.dx / cell) * 0.2)), fy = Math.max(-1, Math.min(1, (ptr.dy / cell) * 0.2))
      if (fx || fy) sim.push(gx, gy, 3.5, fx, fy)
      ptr.dx = ptr.dy = 0
    }

    function loop(ts) {
      if (dead) return
      raf = requestAnimationFrame(loop)
      if (!visible || !sim || ts - last < 15) return
      last = ts
      if (still) {
        // compute ahead in small chunks, then show one still frame
        if (pending > 0) {
          for (let n = Math.min(pending, 8); n > 0; n--, pending--) sim.step()
          if (!pending) draw()
        }
        return
      }
      const t0 = performance.now()
      if (frame++ % stepEvery === 0) { applyPointer(); sim.step(); draw() }
      // slower devices: run the solver less often
      ema = ema * 0.95 + (performance.now() - t0) * 0.05
      if (frame > 120 && frame % 60 === 0 && ema > 14 && stepEvery < 4) stepEvery++
    }

    const local = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      if (e.target !== cv) { ptr.on = false; return }
      const [x, y] = local(e)
      if (ptr.on) { ptr.dx += x - ptr.x; ptr.dy += y - ptr.y }
      ptr.x = x; ptr.y = y; ptr.on = true
    }
    const onLeave = () => { ptr.on = false }
    const onDown = (e) => {
      if (e.target !== cv || !sim || still) return
      const [x, y] = local(e)
      sim.warm(x / cell - 0.5, y / cell - 0.5, 6, 0.8)
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    hero.addEventListener('pointerdown', onDown)

    let rt = 0
    const ro = new ResizeObserver(() => {
      clearTimeout(rt)
      rt = setTimeout(() => {
        const r = cv.getBoundingClientRect()
        if (!sim || Math.abs(r.width - W) > 1 || Math.abs(r.height - H) > 80) build()
      }, 150)
    })
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(cv)

    build()
    raf = requestAnimationFrame(loop)

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      clearTimeout(rt)
      ro.disconnect(); io.disconnect()
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
      hero.removeEventListener('pointerdown', onDown)
    }
  }, [heroRef, canvasRef])
}
