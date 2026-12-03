// A small real-time solver for buoyancy-driven flow (Boussinesq approximation) on a uniform grid,
// with an optional horizontal magnetic field. It computes Fig. 1 (the heated name) and Fig. 2 (the cavity).
//
// Grid units: one cell is 1, one step is 1. The physics is set by dimensionless numbers:
//   Ra (Rayleigh)  how strongly buoyancy drives the flow
//   Ha (Hartmann)  how strongly the magnetic field brakes it
//   Pr (Prandtl)   fixed at 6.2, roughly water, the usual base fluid for nanofluids
//
// Methods: stable-fluids style. Implicit viscosity (Gauss-Seidel), semi-Lagrangian advection of velocity,
// MacCormack advection of heat, pressure projection by SOR, explicit heat diffusion.
// For a horizontal field B = (B, 0) the Lorentz force reduces to -σB²v, which damps vertical motion only.
// Optional extras: a volumetric heat source (used to heat the letters of a name) and Newtonian cooling,
// a slow loss of heat to the surroundings that keeps a cavity heated from inside from filling up with warm fluid.

export const PR = 6.2
const KAPPA = 0.1 // thermal diffusivity in cells²/step (the explicit scheme needs < 0.25)
const NU = PR * KAPPA // kinematic viscosity (handled implicitly, so any value is stable)
const VMAX = 3
export const FLUID = 0, HOT = 1, COLD = 2, WALL = 3 // HOT and COLD walls hold T = 1 and 0; WALL is insulated

// kindAt(x, y) gives the kind of each cell; the outer ring is always solid (insulated unless told otherwise).
export function createSim(w, h, { kindAt = () => FLUID, cooling = 0, depth: depthOpt } = {}) {
  const n = w * h
  const f32 = () => new Float32Array(n)
  const u = f32(), v = f32(), u0 = f32(), v0 = f32(), T = f32(), T0 = f32(), Th = f32(), p = f32(), dv = f32()
  const kind = new Uint8Array(n)

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let k = kindAt(x, y)
      if (!k && (x === 0 || y === 0 || x === w - 1 || y === h - 1)) k = WALL
      kind[y * w + x] = k
    }
  }

  // Fluid cells as flat lists, so the loops skip walls. Pressure needs to know about walls,
  // so cells with four fluid neighbours (the vast majority) take a fast path.
  const fl = [], inner = [], edge = [], edgeMask = []
  for (let i = 0; i < n; i++) {
    if (kind[i]) continue
    fl.push(i)
    const m = (kind[i - 1] ? 0 : 1) | (kind[i + 1] ? 0 : 2) | (kind[i - w] ? 0 : 4) | (kind[i + w] ? 0 : 8)
    if (m === 15) inner.push(i)
    else { edge.push(i); edgeMask.push(m) }
  }
  const F = Int32Array.from(fl), IN = Int32Array.from(inner), ED = Int32Array.from(edge), EM = Uint8Array.from(edgeMask)
  const FX = new Int16Array(F.length), FY = new Int16Array(F.length)
  for (let k = 0; k < F.length; k++) { FX[k] = F[k] % w; FY[k] = (F[k] / w) | 0 }

  // insulated walls copy the mean temperature of the fluid next to them (zero heat flux)
  const insCell = [], insNb = []
  for (let i = 0; i < n; i++) {
    if (kind[i] !== WALL) continue
    const x = i % w, nb = []
    if (x > 0 && !kind[i - 1]) nb.push(i - 1)
    if (x < w - 1 && !kind[i + 1]) nb.push(i + 1)
    if (i >= w && !kind[i - w]) nb.push(i - w)
    if (i < n - w && !kind[i + w]) nb.push(i + w)
    if (nb.length) { insCell.push(i); insNb.push(nb) }
  }

  // length scale in Ra and Ha: the mean depth of fluid between the walls, unless given
  let cols = 0
  for (let x = 1; x < w - 1; x++) for (let y = 1; y < h - 1; y++) if (!kind[y * w + x]) { cols++; break }
  const depth = depthOpt || F.length / Math.max(1, cols)

  const sim = {
    w, h, u, v, T, kind, depth,
    params: { ra: 1e6, ha: 0 },
    mean: 0, // mean fluid temperature, the reference for buoyancy
    sourceRate: 0, // how fast the source cells approach T = 1 (0 switches the source off)
    // a slow wave of stronger and weaker heating that travels along the source, so its plumes keep puffing
    sourceWave: { amp: 0, k: 0, omega: 0 },
    steps: 0,
  }
  let SRC = new Int32Array(0), SRW = new Float32Array(0), SRX = new Int16Array(0)

  // a heat source: weights in [0, 1] per cell (for example, how much of a cell a letter covers)
  sim.setSource = (mask) => {
    const idx = [], wt = [], xs = []
    if (mask) for (let k = 0; k < F.length; k++) { const i = F[k]; if (mask[i] > 0.04) { idx.push(i); wt.push(Math.min(1, mask[i])); xs.push(FX[k]) } }
    SRC = Int32Array.from(idx); SRW = Float32Array.from(wt); SRX = Int16Array.from(xs)
    return SRC
  }

  sim.reset = (initT) => {
    u.fill(0); v.fill(0); p.fill(0)
    for (let i = 0; i < n; i++) T[i] = kind[i] === HOT ? 1 : kind[i] === COLD ? 0 : initT ? initT(i % w, (i / w) | 0) : 0
    insulate()
    let s = 0
    for (let k = 0; k < F.length; k++) s += T[F[k]]
    sim.mean = s / Math.max(1, F.length); sim.steps = 0
  }

  function bilinear(q, px, py) {
    px = px < 0.5 ? 0.5 : px > w - 1.5 ? w - 1.5 : px
    py = py < 0.5 ? 0.5 : py > h - 1.5 ? h - 1.5 : py
    const x0 = px | 0, y0 = py | 0, sx = px - x0, sy = py - y0, j = y0 * w + x0
    return (1 - sx) * ((1 - sy) * q[j] + sy * q[j + w]) + sx * ((1 - sy) * q[j + 1] + sy * q[j + w + 1])
  }
  sim.sample = bilinear

  function insulate() {
    for (let k = 0; k < insCell.length; k++) {
      const nb = insNb[k]
      let s = 0
      for (let j = 0; j < nb.length; j++) s += T[nb[j]]
      T[insCell[k]] = s / nb.length
    }
  }

  // implicit viscosity; walls hold zero velocity (no slip), so they need no special case
  function diffuse(q, q0) {
    const a = NU, d = 1 + 4 * a
    for (let it = 0; it < 3; it++) {
      for (let k = 0; k < F.length; k++) {
        const i = F[k]
        q[i] = (q0[i] + a * (q[i - 1] + q[i + 1] + q[i - w] + q[i + w])) / d
      }
    }
  }

  function advectVelocity() {
    u0.set(u); v0.set(v)
    for (let k = 0; k < F.length; k++) {
      const i = F[k], px = FX[k] - u0[i], py = FY[k] - v0[i]
      // shared bilinear weights for both components
      const cx = px < 0.5 ? 0.5 : px > w - 1.5 ? w - 1.5 : px
      const cy = py < 0.5 ? 0.5 : py > h - 1.5 ? h - 1.5 : py
      const x0 = cx | 0, y0 = cy | 0, sx = cx - x0, sy = cy - y0, j = y0 * w + x0
      const a = (1 - sx) * (1 - sy), b = (1 - sx) * sy, c = sx * (1 - sy), e = sx * sy
      u[i] = a * u0[j] + b * u0[j + w] + c * u0[j + 1] + e * u0[j + w + 1]
      v[i] = a * v0[j] + b * v0[j + w] + c * v0[j + 1] + e * v0[j + w + 1]
    }
  }

  function project() {
    for (let k = 0; k < F.length; k++) {
      const i = F[k]
      dv[i] = -0.5 * (u[i + 1] - u[i - 1] + v[i + w] - v[i - w])
    }
    const om = 1.8 // over-relaxation; pressure is warm-started from the last step
    for (let it = 0; it < 12; it++) {
      for (let k = 0; k < IN.length; k++) {
        const i = IN[k]
        p[i] += om * ((p[i - 1] + p[i + 1] + p[i - w] + p[i + w] + dv[i]) * 0.25 - p[i])
      }
      for (let k = 0; k < ED.length; k++) {
        const i = ED[k], m = EM[k]
        let s = 0, c = 0
        if (m & 1) { s += p[i - 1]; c++ }
        if (m & 2) { s += p[i + 1]; c++ }
        if (m & 4) { s += p[i - w]; c++ }
        if (m & 8) { s += p[i + w]; c++ }
        if (c) p[i] += om * ((s + dv[i]) / c - p[i])
      }
    }
    // walls copy the pressure next to them (zero normal gradient), then subtract the gradient
    for (let k = 0; k < ED.length; k++) {
      const i = ED[k], m = EM[k], pi = p[i]
      const pl = m & 1 ? p[i - 1] : pi, pr = m & 2 ? p[i + 1] : pi, pu = m & 4 ? p[i - w] : pi, pd = m & 8 ? p[i + w] : pi
      u[i] -= 0.5 * (pr - pl); v[i] -= 0.5 * (pd - pu)
    }
    for (let k = 0; k < IN.length; k++) {
      const i = IN[k]
      u[i] -= 0.5 * (p[i + 1] - p[i - 1]); v[i] -= 0.5 * (p[i + w] - p[i - w])
    }
  }

  // MacCormack advection (Selle et al. 2008): a backward then a forward semi-Lagrangian pass
  // estimate the error of the first, which is then removed, with a limiter against overshoot.
  // This keeps thermal plumes thin instead of smearing them out.
  function heat() {
    const r = sim.sourceRate, { amp, k: kw, omega } = sim.sourceWave, ph = sim.steps * omega
    if (r > 0) {
      for (let k = 0; k < SRC.length; k++) {
        const i = SRC[k], g = amp ? 1 - amp + amp * Math.sin(ph - SRX[k] * kw) : 1
        T[i] += (1 - T[i]) * r * SRW[k] * g
      }
    }
    insulate()
    T0.set(T)
    for (let k = 0; k < F.length; k++) {
      const i = F[k]
      Th[i] = bilinear(T0, FX[k] - u[i], FY[k] - v[i])
    }
    for (let i = 0; i < n; i++) if (kind[i]) Th[i] = T0[i]
    for (let k = 0; k < F.length; k++) {
      const i = F[k]
      const back = bilinear(Th, FX[k] + u[i], FY[k] + v[i])
      const t = Th[i] + 0.5 * (T0[i] - back)
      // limit to the range of the four cells the backtrace landed between
      let px = FX[k] - u[i], py = FY[k] - v[i]
      px = px < 0.5 ? 0.5 : px > w - 1.5 ? w - 1.5 : px
      py = py < 0.5 ? 0.5 : py > h - 1.5 ? h - 1.5 : py
      const j = (py | 0) * w + (px | 0)
      const a = T0[j], b = T0[j + 1], c = T0[j + w], d = T0[j + w + 1]
      const lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d)
      T[i] = t < lo ? lo : t > hi ? hi : t
    }
    insulate()
    T0.set(T)
    const keep = 1 - cooling
    let sum = 0
    for (let k = 0; k < F.length; k++) {
      const i = F[k], t = T0[i]
      const tn = (t + KAPPA * (T0[i - 1] + T0[i + 1] + T0[i - w] + T0[i + w] - 4 * t)) * keep
      T[i] = tn
      sum += tn
    }
    sim.mean = sum / Math.max(1, F.length)
  }

  sim.step = () => {
    const { ra, ha } = sim.params
    const g = (ra * NU * KAPPA) / depth ** 3 // buoyancy gβΔT in grid units
    const brake = 1 / (1 + (ha * ha * NU) / (depth * depth)) // implicit Lorentz damping of v
    const tm = sim.mean
    for (let k = 0; k < F.length; k++) {
      const i = F[k]
      const vi = (v[i] - g * (T[i] - tm)) * brake
      v[i] = vi > VMAX ? VMAX : vi < -VMAX ? -VMAX : vi
      const ui = u[i]
      u[i] = ui > VMAX ? VMAX : ui < -VMAX ? -VMAX : ui
    }
    u0.set(u); v0.set(v)
    diffuse(u, u0); diffuse(v, v0)
    advectVelocity()
    project()
    heat()
    sim.steps++
  }

  // pointer interaction, in grid coordinates
  sim.warm = (cx, cy, r, amount) => {
    const r2 = r * r
    for (let y = Math.max(1, Math.floor(cy - r)); y < Math.min(h - 1, cy + r + 1); y++) {
      for (let x = Math.max(1, Math.floor(cx - r)); x < Math.min(w - 1, cx + r + 1); x++) {
        const i = y * w + x
        if (kind[i]) continue
        const d2 = (x - cx) ** 2 + (y - cy) ** 2
        if (d2 > r2) continue
        T[i] += (1 - T[i]) * amount * Math.exp((-2 * d2) / r2)
      }
    }
  }
  sim.push = (cx, cy, r, fx, fy) => {
    const r2 = r * r
    for (let y = Math.max(1, Math.floor(cy - r)); y < Math.min(h - 1, cy + r + 1); y++) {
      for (let x = Math.max(1, Math.floor(cx - r)); x < Math.min(w - 1, cx + r + 1); x++) {
        const i = y * w + x
        if (kind[i]) continue
        const g = Math.exp((-2 * ((x - cx) ** 2 + (y - cy) ** 2)) / r2)
        u[i] += fx * g; v[i] += fy * g
      }
    }
  }

  sim.reset()
  return sim
}
