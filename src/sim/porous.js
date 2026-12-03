// Fig. 3: particles carried through a porous filter by a Darcy flow.
//
// The grains are discs with a permeability 500 times lower than the open pores. The pressure satisfies
// ∇·(k∇p) = 0, with a pressure drop from left to right and no flow through the top and bottom. It is solved
// once by SOR, and the Darcy velocity u = -k∇p carries the particles. A particle that touches a grain
// may stick to it; the share of particles caught is the filtration efficiency.
// Units are CSS pixels, and velocities are in pixels per 60 Hz frame.

const K_GRAIN = 0.002
const CAPTURE = 1.3 // how close (px) a particle must come to a grain surface to be able to stick
const P_STICK = 0.035 // chance per frame that a particle touching a grain sticks
const MAX_DEPOSITS = 700

export function createFilter(W, H, { rand = Math.random, iterations = 300 } = {}) {
  // --- grains: random discs that do not overlap, packed into the middle of the frame ---
  const rMin = Math.max(6, Math.min(14, Math.min(W, H) * 0.03)), rMax = rMin * 1.8, gap = Math.max(6, rMin * 0.6)
  const x0 = W * 0.22, x1 = W * 0.8
  const grains = []
  for (let a = 0; a < 6000 && grains.length < 400; a++) {
    const r = rMin + (rMax - rMin) * rand() ** 1.4
    const x = x0 + r + (x1 - x0 - 2 * r) * rand(), y = -0.6 * r + (H + 1.2 * r) * rand()
    let ok = true
    for (const g of grains) {
      const d = g.r + r + gap
      if ((g.x - x) ** 2 + (g.y - y) ** 2 < d * d) { ok = false; break }
    }
    if (ok) grains.push({ x, y, r })
  }

  // --- permeability on a grid of cells ---
  const cell = Math.max(4, Math.round(Math.sqrt((W * H) / 14000)))
  const gw = Math.ceil(W / cell), gh = Math.ceil(H / cell), n = gw * gh
  const k = new Float32Array(n).fill(1)
  const near = new Int16Array(n) // index of the grain whose surface is closest to each cell
  for (let j = 0; j < gh; j++) {
    for (let i = 0; i < gw; i++) {
      const x = (i + 0.5) * cell, y = (j + 0.5) * cell
      let best = Infinity, bi = 0
      for (let g = 0; g < grains.length; g++) {
        const G = grains[g], ex = x - G.x, ey = y - G.y, d = Math.sqrt(ex * ex + ey * ey) - G.r
        if (d < best) { best = d; bi = g }
      }
      near[j * gw + i] = bi
      if (best < 0) k[j * gw + i] = K_GRAIN
    }
  }

  // --- pressure: ∇·(k∇p) = 0 by SOR, p = 1 on the left, p = 0 on the right ---
  const hm = (a, b) => (2 * a * b) / (a + b) // permeability of the face between two cells
  const cE = new Float32Array(n), cW = new Float32Array(n), cN = new Float32Array(n), cS = new Float32Array(n), cs = new Float32Array(n)
  for (let j = 0; j < gh; j++) {
    for (let i = 0; i < gw; i++) {
      const c = j * gw + i
      if (i < gw - 1) cE[c] = hm(k[c], k[c + 1])
      if (i > 0) cW[c] = hm(k[c], k[c - 1])
      if (j > 0) cN[c] = hm(k[c], k[c - gw])
      if (j < gh - 1) cS[c] = hm(k[c], k[c + gw])
      cs[c] = cE[c] + cW[c] + cN[c] + cS[c]
    }
  }
  const p = new Float32Array(n)
  for (let c = 0; c < n; c++) p[c] = 1 - (c % gw) / (gw - 1) // start from the solution without grains
  const om = 2 / (1 + Math.sin(Math.PI / Math.max(gw, gh))) // near-optimal over-relaxation
  for (let it = 0; it < iterations; it++) {
    for (let j = 0; j < gh; j++) {
      const row = j * gw
      for (let i = 1; i < gw - 1; i++) {
        const c = row + i
        let s = cE[c] * p[c + 1] + cW[c] * p[c - 1]
        if (j > 0) s += cN[c] * p[c - gw]
        if (j < gh - 1) s += cS[c] * p[c + gw]
        p[c] += om * (s / cs[c] - p[c])
      }
    }
  }

  // --- Darcy velocity at cell centres (the mean of the fluxes through opposite faces) ---
  const u = new Float32Array(n), v = new Float32Array(n)
  for (let j = 0; j < gh; j++) {
    for (let i = 0; i < gw; i++) {
      const c = j * gw + i
      const fe = i < gw - 1 ? -cE[c] * (p[c + 1] - p[c]) : NaN, fw = i > 0 ? -cW[c] * (p[c] - p[c - 1]) : NaN
      const fs = j < gh - 1 ? -cS[c] * (p[c + gw] - p[c]) : 0, fn = j > 0 ? -cN[c] * (p[c] - p[c - gw]) : 0
      u[c] = isNaN(fe) ? fw : isNaN(fw) ? fe : 0.5 * (fe + fw)
      v[c] = 0.5 * (fs + fn)
    }
  }
  // scale so the flow arriving from the left crosses the frame in about ten seconds
  let su = 0, sn = 0
  const inlet = Math.max(2, Math.floor((x0 - rMax) / cell))
  for (let j = 0; j < gh; j++) for (let i = 0; i < inlet; i++) { su += u[j * gw + i]; sn++ }
  const scale = W / 600 / Math.max(1e-9, su / sn)
  for (let c = 0; c < n; c++) { u[c] *= scale; v[c] *= scale }

  const out = [0, 0]
  function vel(x, y) {
    let gx = x / cell - 0.5, gy = y / cell - 0.5
    gx = gx < 0 ? 0 : gx > gw - 1.001 ? gw - 1.001 : gx
    gy = gy < 0 ? 0 : gy > gh - 1.001 ? gh - 1.001 : gy
    const i = gx | 0, j = gy | 0, sx = gx - i, sy = gy - j, c = j * gw + i
    const i1 = i < gw - 1 ? 1 : 0, j1 = j < gh - 1 ? gw : 0
    out[0] = (1 - sy) * ((1 - sx) * u[c] + sx * u[c + i1]) + sy * ((1 - sx) * u[c + j1] + sx * u[c + j1 + i1])
    out[1] = (1 - sy) * ((1 - sx) * v[c] + sx * v[c + i1]) + sy * ((1 - sx) * v[c + j1] + sx * v[c + j1 + i1])
    return out
  }
  function nearestGrain(x, y) {
    const i = Math.min(gw - 1, Math.max(0, (x / cell) | 0)), j = Math.min(gh - 1, Math.max(0, (y / cell) | 0))
    return grains[near[j * gw + i]]
  }

  // --- streamlines for the still background of the figure ---
  function streamlines(count) {
    const lines = []
    for (let s = 0; s < count; s++) {
      let x = 1, y = ((s + 0.5) / count) * H
      const pts = [x, y]
      for (let it = 0; it < 4000 && x < W - 1; it++) {
        const [a, b] = vel(x, y), m = Math.sqrt(a * a + b * b)
        if (m < 1e-4) break
        const mx = x + (a / m) * 1.2, my = y + (b / m) * 1.2
        const [c, d] = vel(mx, my), m2 = Math.sqrt(c * c + d * d)
        if (m2 < 1e-4) break
        x += (c / m2) * 2.4; y += (d / m2) * 2.4
        if (it % 2) pts.push(x, y)
      }
      lines.push(pts)
    }
    return lines
  }

  // --- particles ---
  const particles = [], deposits = []
  const stats = { released: 0, caught: 0, passed: 0 }
  function release(x, y) {
    const G = nearestGrain(x, y)
    if (Math.hypot(x - G.x, y - G.y) < G.r + CAPTURE) return
    particles.push({ x, y, px: x, py: y, still: 0 })
    stats.released++
  }

  // advance by dt frames; returns the new deposits, and whether old ones were cleared (the layer needs a redraw)
  function step(dt) {
    const added = []
    let cleared = false
    // a steady trickle from the left edge
    const rate = (H / 800) * dt
    for (let s = rate + rand(); s >= 1; s--) release(1 + rand() * 2, rand() * H)

    for (let q = particles.length - 1; q >= 0; q--) {
      const P = particles[q]
      const [a, b] = vel(P.x, P.y), mx = P.x + a * dt * 0.5, my = P.y + b * dt * 0.5 // midpoint rule
      const [c, d] = vel(mx, my)
      P.px = P.x; P.py = P.y // kept for drawing the short streak behind each particle
      P.x += c * dt; P.y += d * dt
      P.still = c * c + d * d < 0.0004 ? P.still + dt : 0
      if (P.x > W + 2 || P.y < -2 || P.y > H + 2 || P.still > 120) {
        if (P.x > W + 2) stats.passed++
        particles[q] = particles[particles.length - 1]; particles.pop()
        continue
      }
      const G = nearestGrain(P.x, P.y), dx = P.x - G.x, dy = P.y - G.y, dist = Math.sqrt(dx * dx + dy * dy)
      if (dist - G.r < CAPTURE && rand() < 1 - (1 - P_STICK) ** dt) {
        const f = (G.r + 1.4) / Math.max(1e-6, dist)
        const D = { x: G.x + dx * f, y: G.y + dy * f }
        deposits.push(D); added.push(D); stats.caught++
        particles[q] = particles[particles.length - 1]; particles.pop()
      }
    }
    if (deposits.length > MAX_DEPOSITS) { deposits.splice(0, deposits.length - MAX_DEPOSITS + 200); cleared = true }
    return { added, cleared }
  }

  return { W, H, grains, particles, deposits, stats, release, step, streamlines, vel, x0, x1 }
}
