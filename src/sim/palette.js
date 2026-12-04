// Colours for the live figures, for day and night. Each figure reads palette() when it starts and again when
// the theme changes (see onTheme in src/theme.js), so switching never restarts a simulation.
// Keep `paper` in step with --paper in styles.css.
import { currentTheme } from '../theme.js'

const DAY = {
  paper: '#fcfbf8',
  // Fig. 1: one warm ink. Cool fluid is the paper itself; heat shows as coral that deepens with temperature.
  heat: [[0, '#fcfbf8'], [0.1, '#fcf0ea'], [0.3, '#f9dccf'], [0.55, '#f4b8a3'], [0.8, '#ec9077'], [1, '#e2694d']],
  thread: '222,86,58', threadAlpha: 0.35,
  // Fig. 2: centred on the mean temperature. The well-mixed bulk stays paper,
  // rising warm fluid turns pale coral, sinking cool fluid pale teal.
  hotSide: [[0, '#fcfbf8'], [0.35, '#fdebe4'], [0.7, '#f5b3a0'], [1, '#e9806a']],
  coldSide: [[0, '#fcfbf8'], [0.35, '#e8f3f5'], [0.7, '#b2d9e4'], [1, '#6fb3c8']],
  tracers: ['217,72,47', '15,124,150', '11,26,36'], // warm, cool, near the mean
  tracerAlpha: [0.55, 0.55, 0.32],
  floor: '#fbe6de', floorLine: '#e06a50', lid: '#5aa6bb', field: '15,124,150',
  // Fig. 3
  ink: '11,26,36', grain: '#f3f0e9', caught: '#d9482f',
}

// Night: a dark cavity in which the heat glows, like embers
const NIGHT = {
  paper: '#0c161d',
  heat: [[0, '#0c161d'], [0.1, '#1a1a1d'], [0.3, '#3a211b'], [0.55, '#6e2f22'], [0.8, '#b04a33'], [1, '#f06a4f']],
  thread: '255,138,104', threadAlpha: 0.5,
  hotSide: [[0, '#0c161d'], [0.35, '#2a1c1b'], [0.7, '#6a2f24'], [1, '#b8503a']],
  coldSide: [[0, '#0c161d'], [0.35, '#0f2530'], [0.7, '#174a5a'], [1, '#237c93']],
  tracers: ['255,128,98', '92,196,222', '238,236,230'],
  tracerAlpha: [0.62, 0.62, 0.22],
  floor: '#34201b', floorLine: '#f06a4f', lid: '#45b3cc', field: '92,196,222',
  ink: '238,236,230', grain: '#16242d', caught: '#ff7a5c',
}

export const palette = () => (currentTheme() === 'dark' ? NIGHT : DAY)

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
export function buildDivergingLut(pal = palette()) {
  const lut = new Uint32Array(512)
  for (let k = 0; k < 512; k++) {
    const s = (k - 256) / 256
    lut[k] = pack(s >= 0 ? ramp(pal.hotSide, s) : ramp(pal.coldSide, -s))
  }
  return lut
}
