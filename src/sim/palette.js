// Colour maps for the live figures, drawn on the page's paper colour (keep PAPER in sync with --paper in styles.css).
export const PAPER = '#fcfbf8'

// Fig. 1: one warm ink. Cool fluid is the paper itself; heat shows as coral that deepens with temperature.
export const HEAT = [[0, PAPER], [0.1, '#fcf0ea'], [0.3, '#f9dccf'], [0.55, '#f4b8a3'], [0.8, '#ec9077'], [1, '#e2694d']]

// Fig. 2: centred on the mean temperature. The well-mixed bulk stays paper,
// rising warm fluid turns pale coral, sinking cool fluid pale teal.
const HOT_SIDE = [[0, PAPER], [0.35, '#fdebe4'], [0.7, '#f5b3a0'], [1, '#e9806a']]
const COLD_SIDE = [[0, PAPER], [0.35, '#e8f3f5'], [0.7, '#b2d9e4'], [1, '#6fb3c8']]

const hex = (c) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16))
const pack = ([r, g, b]) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0 // ABGR, as ImageData expects

function ramp(stops, t) {
  for (let k = 1; k < stops.length; k++) {
    if (t <= stops[k][0]) {
      const [t0, c0] = stops[k - 1], [t1, c1] = stops[k]
      const f = (t - t0) / (t1 - t0), a = hex(c0), b = hex(c1)
      return a.map((x, j) => Math.round(x + (b[j] - x) * f))
    }
  }
  return hex(stops[stops.length - 1][1])
}

// n entries from t = 0 to t = 1
export function buildLut(stops, n = 1024) {
  const lut = new Uint32Array(n)
  for (let k = 0; k < n; k++) lut[k] = pack(ramp(stops, k / (n - 1)))
  return lut
}

// 512 entries: index 0 is coldest, 256 is the mean, 511 is hottest
export function buildDivergingLut() {
  const lut = new Uint32Array(512)
  for (let k = 0; k < 512; k++) {
    const s = (k - 256) / 256
    lut[k] = pack(s >= 0 ? ramp(HOT_SIDE, s) : ramp(COLD_SIDE, -s))
  }
  return lut
}
